// src/app/admin/finance/payroll/engines/lop-calculation.engine.ts
/**
 * LOP (Loss Of Pay) calculation engine
 *
 * Typical school rules:
 *  - LOP deduction = per-day gross * lopDays
 *  - per-day gross computed from base: usually monthly gross / workingDays
 *  - Employees joining mid-month: prorate working days and gross accordingly (handled via inputs)
 *  - Rounding: round to nearest rupee
 *
 * This module accepts a few options for policy:
 *  - basis: 'GROSS' | 'BASIC'  (PF/ESI basis affects statutory calculations, but LOP usually uses gross)
 *  - workingDaysInMonth: number
 */

import { roundAmount } from '../utils/payroll-format.util';

export interface LopCalcInput {
  grossMonthly: number;
  basicMonthly?: number;
  workingDaysInMonth: number; // e.g., 26
  lopDays: number;
  proratedDays?: number; // days employee was on payroll (for join/leave)
  policy?: {
    perDayBasis?: 'GROSS' | 'BASIC';
  };
}

export interface LopCalcResult {
  perDayAmount: number;
  lopDeduction: number;
  notes?: string;
}

/**
 * Compute per-day amount and lop deduction.
 */
export function calculateLop(input: LopCalcInput): LopCalcResult {
  const basis = input.policy?.perDayBasis ?? 'GROSS';

  // Effective working days: if proratedDays provided use that as denominator to penalize mid-join? Usually denominator remains workingDaysInMonth.
  // Most schools use standard working days (policy) as denominator. We'll support both via policy flag later. For now use workingDaysInMonth.
  const denom = input.workingDaysInMonth || 26;

  const perDayAmount =
    basis === 'BASIC'
      ? roundAmount((input.basicMonthly ?? Math.round(0.6 * input.grossMonthly)) / denom)
      : roundAmount(input.grossMonthly / denom);

  const lopDeduction = roundAmount(perDayAmount * input.lopDays);

  return {
    perDayAmount,
    lopDeduction,
    notes: `LOP basis ${basis}, denom ${denom}`,
  };
}
