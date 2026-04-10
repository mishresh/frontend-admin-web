// src/app/admin/finance/fee-demand/models/fee-demand.model.ts

export type FeeDemandStatus =
  | 'DRAFT' // generated but not issued
  | 'ISSUED' // visible to parents
  | 'PARTIALLY_PAID'
  | 'PAID'
  | 'OVERDUE'
  | 'CANCELLED'; // credit-note / void

export interface FeeDemand {
  id: string;
  demandNo: string; // shown to users (Invoice No / Challan No)

  academicYear: string;
  feeStructureId: string;

  /* ===== STUDENT ===== */
  studentId: string;
  studentName: string;
  admissionNo: string;

  guardianName: string;
  guardianMobile?: string;

  className: string;
  section?: string;

  /* ===== LINE ITEMS ===== */
  items: FeeDemandItem[];

  totalAmount: number;
  paidAmount: number;
  balanceAmount: number;

  issueDate: string;
  dueDate?: string;

  status: FeeDemandStatus;

  /* ===== AUDIT ===== */
  createdBy: string;
  createdAt: string;
  updatedAt?: string;

  reprintCount: number;
}

export interface FeeDemandItem {
  feeComponentCode: string; // TUI, EXM, TRN
  description: string;
  amount: number;
}
