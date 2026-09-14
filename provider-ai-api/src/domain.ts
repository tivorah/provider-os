export const roles = ["owner", "administrator", "hr_manager", "roster_coordinator", "compliance_manager", "finance_officer", "support_worker", "auditor"] as const;
export type Role = typeof roles[number];
export const candidateStages = ["applied", "screening", "interview", "offer", "hired", "rejected", "withdrawn"] as const;
export type CandidateStage = typeof candidateStages[number];
export type JobStatus = "draft" | "open" | "paused" | "closed";

export interface AuthUser { id: string; email: string; firstName: string; lastName: string; }
export interface Organisation { id: string; name: string; slug: string; }
export interface Membership { organisationId: string; userId: string; role: Role; }
export interface SessionPrincipal extends AuthUser { organisation: Organisation; role: Role; }
export interface StoredUser extends AuthUser { passwordHash: string; isActive: boolean; }

export interface Job {
  id: string; organisationId: string; title: string; location: string; employmentType: string;
  description: string; status: JobStatus; channels: string[]; createdBy: string; createdAt: string;
}

export interface Candidate {
  id: string; organisationId: string; jobId?: string; firstName: string; lastName: string; email: string;
  phone?: string; location: string; stage: CandidateStage; score: number; source: string; notes?: string; createdAt: string;
}

export interface Employee {
  id: string; organisationId: string; candidateId?: string; firstName: string; lastName: string; email: string;
  phone?: string; jobTitle: string; employmentType: string; status: "onboarding" | "active" | "inactive" | "terminated"; createdAt: string;
}

export interface AuditEvent { organisationId?: string; actorUserId?: string; action: string; entityType: string; entityId?: string; requestId?: string; ipAddress?: string; metadata?: Record<string, unknown>; }

export interface DashboardWidget { id: string; title: string; value: string; detail: string; trend?: string; tone: "indigo" | "mint" | "amber" | "rose"; }
