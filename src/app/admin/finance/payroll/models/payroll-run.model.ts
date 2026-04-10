import { PayrollEntry } from './payroll-entry.model';

export type PayrollRunStatus = 'DRAFT' | 'APPROVED' | 'PAID' | 'LOCKED';

export interface PayrollRun {
  id: string;
  month: string;

  generatedAt: string;
  generatedBy?: string;

  approvedAt?: string;
  approvedBy?: string;

  paidAt?: string;
  lockedAt?: string;

  status: PayrollRunStatus;
  entries: PayrollEntry[];
}
