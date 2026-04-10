export interface Deduction {
  code: string; // PF, ESI, TDS, LOP
  label: string;
  amount: number;
  statutory?: boolean;
}
