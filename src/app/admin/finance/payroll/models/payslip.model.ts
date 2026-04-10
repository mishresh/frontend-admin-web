/* =========================================================
 * Payslip Model – Indian School Payroll (FINAL, STABLE)
 * ========================================================= */

export type PaymentMode = 'BANK_TRANSFER' | 'CHEQUE';

/* ================= EARNINGS ================= */

export interface PayslipEarnings {
  basic: number;
  hra?: number;
  allowances?: number;
  incentives?: number;
  arrears?: number;
}

/* ================= DEDUCTIONS ================= */

export interface PayslipDeductions {
  pf?: number;
  esi?: number;
  tds?: number;
  lop?: number; // Loss of Pay
  advanceRecovery?: number; // Salary advance recovery
  other?: number;
}

/* ================= ATTENDANCE ================= */

export interface PayslipAttendance {
  workingDays: number;
  presentDays: number;
  leaveDays: number;
  lopDays: number;
  payableDays: number;
}

/* ================= AUDIT ================= */

export interface PayslipAudit {
  payrollRunId: string;
  generatedAt: string;
  generatedBy: string;
  approvedBy: string;
  paidAt?: string; // optional until paid
}

/* ================= MAIN PAYSLIP ================= */

export interface Payslip {
  /* Identity */
  id: string; // PS-YYYY-MM-STAFFID
  month: string; // YYYY-MM

  /* Staff Info */
  staffId: string;
  staffName: string;
  role: string;
  department: string;

  /* Attendance Snapshot */
  attendance: PayslipAttendance;

  /* Salary */
  earnings: PayslipEarnings;
  deductions: PayslipDeductions;

  grossPay: number;
  totalDeductions: number;
  netPay: number;

  /* Payment */
  paymentMode: PaymentMode;
  bankRef?: string;

  /* Audit */
  audit: PayslipAudit;

  /* Status */
  status: 'GENERATED' | 'PAID' | 'LOCKED';
}
