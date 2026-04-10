export interface SalaryStructure {
  staffId: string;

  basic: number;
  hra: number;
  allowances: number;

  deductions: {
    pf?: number;
    esi?: number;
    tds?: number;
  };

  paymentCycle: 'MONTHLY';
}
