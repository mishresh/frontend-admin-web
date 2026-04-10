export interface StaffSalaryProfile {
  staffId: string;
  staffName: string;
  role: string;

  payScaleId: string;
  grossOverride?: number;

  fixedAllowances?: {
    [code: string]: number;
  };

  deductionOverrides?: {
    pfPct?: number;
    esiPct?: number;
    tdsMonthly?: number;
  };

  active: boolean; // ✅ NOT isActive
}
