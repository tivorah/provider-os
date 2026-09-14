import { pgEnum } from "drizzle-orm/pg-core";

export const roleEnum = pgEnum("role", ["owner", "administrator", "hr_manager", "roster_coordinator", "compliance_manager", "finance_officer", "support_worker", "auditor"]);
export const candidateStageEnum = pgEnum("candidate_stage", ["applied", "screening", "interview", "offer", "hired", "rejected", "withdrawn"]);
export const jobStatusEnum = pgEnum("job_status", ["draft", "open", "paused", "closed"]);
export const employmentStatusEnum = pgEnum("employment_status", ["onboarding", "active", "inactive", "terminated"]);
