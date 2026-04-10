export interface Allowance {
  code: string; // e.g. HRA, TA, BONUS
  label: string;
  amount: number; // monthly amount
  taxable: boolean;
}
