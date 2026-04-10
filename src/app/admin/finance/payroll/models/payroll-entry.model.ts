export type PayrollEntryStatus = 'PENDING' | 'APPROVED' | 'PAID';

export interface PayrollEntry {
  /* ================= STAFF ================= */
  staffId: string;
  staffName: string;
  role: string;

  /* ================= ATTENDANCE ================= */
  attendance: {
    workingDays: number;
    presentDays: number;
    leaveDays: number;
    lopDays: number;
  };

  /* ================= EARNINGS ================= */
  earnings: {
    basic: number;
    hra: number;
    allowances: {
      code: string;
      label: string;
      amount: number;
      taxable: boolean;
    }[];
    gross: number;
  };

  /* ================= DEDUCTIONS ================= */
  deductions: {
    statutory: {
      code: string; // PF / ESI / TDS
      label: string;
      amount: number;
      statutory: boolean;
    }[];
    other: {
      code: string;
      label: string;
      amount: number;
    }[];
    lop: number; // derived LOP deduction
    total: number; // final deduction total
  };

  /* ================= FINAL ================= */
  lopDeduction: number;
  netPay: number;

  status: PayrollEntryStatus;
}
