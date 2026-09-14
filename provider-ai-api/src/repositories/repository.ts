import type { AuditEvent, Candidate, CandidateStage, Employee, Job, Membership, Organisation, Role, StoredUser } from "../domain.js";

export interface RegisterWorkspaceInput { organisationName: string; firstName: string; lastName: string; email: string; passwordHash: string; }
export interface CreateJobInput { title: string; location: string; employmentType: string; description: string; status: "draft" | "open"; channels: string[]; }
export interface UpdateJobInput { title: string; location: string; employmentType: string; description: string; status: "draft" | "open" | "paused" | "closed"; channels?: string[]; }
export interface CreateCandidateInput { jobId?: string; firstName: string; lastName: string; email: string; phone?: string; location: string; score: number; source: string; notes?: string; }

export interface Repository {
  registerWorkspace(input: RegisterWorkspaceInput): Promise<{ user: StoredUser; organisation: Organisation; membership: Membership }>;
  findUserByEmail(email: string): Promise<StoredUser | undefined>;
  getFirstPrincipal(userId: string): Promise<{ user: StoredUser; organisation: Organisation; membership: Membership } | undefined>;
  getPrincipal(userId: string, organisationId: string): Promise<{ user: StoredUser; organisation: Organisation; membership: Membership } | undefined>;
  listJobs(organisationId: string): Promise<Job[]>;
  createJob(organisationId: string, actorUserId: string, input: CreateJobInput): Promise<Job>;
  updateJob(organisationId: string, jobId: string, input: UpdateJobInput): Promise<Job | undefined>;
  listCandidates(organisationId: string, stage?: CandidateStage): Promise<Candidate[]>;
  getCandidate(organisationId: string, candidateId: string): Promise<Candidate | undefined>;
  createCandidate(organisationId: string, input: CreateCandidateInput): Promise<Candidate>;
  moveCandidate(organisationId: string, candidateId: string, stage: CandidateStage): Promise<Candidate | undefined>;
  convertCandidate(organisationId: string, candidateId: string, actorUserId: string): Promise<{ candidate: Candidate; employee: Employee } | undefined>;
  listEmployees(organisationId: string): Promise<Employee[]>;
  createInvitation(organisationId: string, actorUserId: string, email: string, role: Role, tokenHash: string, expiresAt: Date): Promise<{ id: string; email: string; role: Role; expiresAt: string }>;
  appendAudit(event: AuditEvent): Promise<void>;
  close(): Promise<void>;
}
