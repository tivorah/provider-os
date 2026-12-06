# Access management and shift notes — API contract

All routes are under `/v1`, use the `{ data }` / `{ error: { code, message, fields? } }` envelope, and require a session
(web: HTTP-only cookie; mobile: `Authorization: Bearer <token>`) unless marked **public**.

## Principal (`GET /v1/auth/me`, login, register, accept-invitation)

```ts
interface Principal {
  id: string; email: string; firstName: string; lastName: string;
  organisation: { id: string; name: string; slug: string };
  role: Role;              // built-in role that decides record scoping (a custom role reports its base role)
  roleName: string;        // what people see, e.g. "Owner" or "Team leader"
  customRoleId?: string;
  permissions: PermissionMap;   // effective permissions — clients decide navigation from THIS, never from role names
}
type Role = "owner" | "administrator" | "hr_manager" | "roster_coordinator" | "compliance_manager" | "finance_officer" | "support_worker" | "auditor";
type PermissionMap = Partial<Record<Resource, string[]>>;
```

Permission catalogue (resource → actions):

| Resource | Actions | Meaning |
|---|---|---|
| organisation | admin | Workspace settings |
| access | read, manage | Members, roles, invitations |
| workforce | read, manage | Workforce |
| recruitment | read, manage | Recruitment |
| participants | read, manage | Participants |
| roster | read, manage, perform | View roster / build & assign / work own shifts (clock in/out, write notes) |
| shift_notes | read, review | See all notes / approve or return |
| finance | read, manage | Accounting & payroll |
| integrations | read, sync, manage | Xero etc. |
| compliance | read, manage | Compliance |
| reports | read | Reports |
| audit | read | Audit log |

A suspended member gets `403 { code: "ACCESS_SUSPENDED" }` on every request and on login.

## Access management (`access.read` to view, `access.manage` to change)

| Method & path | Body | Returns |
|---|---|---|
| GET `/access/catalogue` | – | `{ resources: [{ key, label, description, actions: [{ key, label }] }], builtInRoles: [{ role, name, description, permissions }], customBaseRoles: [{ role, name, scope }] }` |
| GET `/access/members` | – | `Member[]` |
| PATCH `/access/members/:userId` | `{ role: Role }` **or** `{ customRoleId: uuid }` | `Member` |
| POST `/access/members/:userId/suspend` | – | `Member` |
| POST `/access/members/:userId/reactivate` | – | `Member` |
| GET `/access/roles` | – | `CustomRole[]` |
| POST `/access/roles` | `{ name, description?, baseRole, permissions }` | `CustomRole` (201) |
| PATCH `/access/roles/:id` | same as POST (full replace) | `CustomRole` |
| DELETE `/access/roles/:id` | – | 204 |
| GET `/access/invitations` | – | `PendingInvitation[]` |
| POST `/access/invitations` | `{ email, role }` (not owner) **or** `{ email, customRoleId }` | `{ id, email, role, expiresAt, roleName, acceptUrl }` (201) — `acceptUrl` is shown once; the admin copies and shares it (no email is sent) |
| DELETE `/access/invitations/:id` | – | 204 (revoke) |
| GET `/access/me` | – | `{ role, roleName, customRoleId?, permissions }` |

```ts
interface Member { userId: string; email: string; firstName: string; lastName: string; role: Role; customRole?: { id: string; name: string }; status: "active" | "suspended"; joinedAt: string; lastLoginAt?: string; }
interface CustomRole { id: string; name: string; description: string; baseRole: Role /* never owner/administrator */; permissions: PermissionMap; memberCount: number; createdAt: string; updatedAt: string; }
interface PendingInvitation { id: string; email: string; role: Role; customRole?: { id: string; name: string }; invitedBy?: string; expiresAt: string; createdAt: string; }
```

Error codes the UI should explain in plain words:
`SELF_CHANGE` (409, can't change your own access or edit the role you hold), `OWNER_REQUIRED` / `ADMIN_REQUIRED` (403),
`PERMISSION_ESCALATION` (403, message lists the permissions the actor lacks), `LAST_OWNER` (409), `ROLE_NAME_TAKEN` (409),
`ROLE_IN_USE` (409), `EMAIL_EXISTS` (409), `INVITATION_PENDING` (409), `VALIDATION_FAILED` (400, with `fields`).

Built-in roles are read-only templates: show their permissions, offer "Duplicate as custom role".
Custom role `baseRole` options come from `customBaseRoles` (scope: support_worker ⇒ "Own assigned shifts and notes only").

### Invitation acceptance (**public**)

- GET `/auth/invitations/:token` → `{ organisationName, email, roleName, expiresAt }` or 404 `INVITATION_UNAVAILABLE`.
- POST `/auth/accept-invitation` `{ token, firstName, lastName, password (12–128) }` → 201 `Principal` and a session cookie.
- The link format is `<web origin>/#/invite?token=<token>`.

## Shift notes

Who: the **assigned worker** (has `roster.perform` and the shift is theirs) writes notes. Reviewers (`shift_notes.review`)
approve or return them. `shift_notes.read` sees all notes; everyone else sees only their own.

Notes can be added while the shift is `in_progress`, or up to 7 days after it was completed (else 409 `SHIFT_NOT_ACTIONABLE`).
Clock-out's `completionNote` is also queued as a `kind: "completion"` note.

```ts
interface ShiftNote {
  id: string; shiftId: string; participantId: string; participantName: string; authorUserId?: string; authorName?: string;
  kind: "progress" | "completion"; body: string; wellbeing?: "great" | "good" | "okay" | "low" | "distressed"; goals?: string;
  incidentOccurred: boolean; source: "manual" | "ai_assisted" | "voice"; transcript?: string;
  hasAudio: boolean; audioContentType?: string; audioSizeBytes?: number; audioDurationSeconds?: number;
  status: "submitted" | "approved" | "returned"; reviewedByName?: string; reviewedAt?: string; reviewComment?: string;
  shiftStartsAt: string; shiftEndsAt: string; createdAt: string; updatedAt: string;
}
```

| Method & path | Body | Returns |
|---|---|---|
| GET `/shifts/:shiftId/notes` | – | `ShiftNote[]` oldest first |
| POST `/shifts/:shiftId/notes` | `{ body (10–5000), kind?, wellbeing?, goals? (≤1500), incidentOccurred?, source?, transcript? }` | `ShiftNote` (201) |
| POST `/shifts/:shiftId/transcribe` | multipart, file field `audio` | `{ transcript }`; **503 `AI_NOT_CONFIGURED`** when the deployment has not enabled it — fall back to typing, the recording can still be attached |
| GET `/shift-notes?status=&participantId=&authorUserId=&mine=true&limit=25&offset=0` | – | `{ data: ShiftNote[], meta: { total, limit, offset } }` newest first (limit ≤ 100) |
| GET `/shift-notes/:id` | – | `ShiftNote` |
| PATCH `/shift-notes/:id` | `{ body, wellbeing?: x\|null, goals?: x\|null, incidentOccurred?, source?, transcript?: x\|null }` | `ShiftNote` — author only, not when approved; status goes back to `submitted` |
| PUT `/shift-notes/:id/audio` | multipart: file field `audio`, optional text field `durationSeconds` (≤600) | `ShiftNote` — author only; ≤15 MB; M4A/MP4, WebM, Ogg, WAV, MP3, AAC (checked by bytes; else 415 `UNSUPPORTED_AUDIO`) |
| GET `/shift-notes/:id/audio` | – | audio bytes (fetch with credentials and play from a blob URL) |
| POST `/shift-notes/:id/review` | `{ decision: "approved" \| "returned", comment? }` — comment (≥5 chars) required when returning | `ShiftNote`; 409 `NOTE_NOT_REVIEWABLE` if not `submitted`; 403 for your own note |

Existing shift endpoints used by the worker flow: `GET /shifts` (workers get only their own published/in-progress/completed
shifts), `POST /shifts/:id/clock-in`, `POST /shifts/:id/clock-out { completionNote (10–2500), noteSource }`,
`POST /shifts/:id/draft-note { observations }` → `{ note }` (503 `AI_NOT_CONFIGURED` when off).
