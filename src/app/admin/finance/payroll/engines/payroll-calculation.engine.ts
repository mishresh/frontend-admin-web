// src/app/admin/finance/payroll/engines/payroll-calculation.engine.ts
/**
 * Payroll calculation engine
 *
 * Orchestrates:
 *  - salary split
 *  - LOP calculation
 *  - statutory deductions (PF/ESI)
 *  - tax (TDS) estimate (using tax engine)
 *
 * Designed for Indian school scenarios. It produces a PayrollEntry object (see models).
 *
 * The function is pure and must be used by service layer which supplies:
 *  - staff profile
 *  - payScale
 *  - attendance (workingDays, presentDays, leaveDays, lopDays)
 *  - statutory rates (PF/ESI) and policy (PF on BASIC by default)
 */

import { StaffSalaryProfile } from '../models/staff-salary-profile.model';
import { PayScale } from '../models/pay-scale.model';
import { PayrollEntry } from '../models/payroll-entry.model';
import { splitSalary } from './salary-split.engine';
import { calculateLop } from './lop-calculation.engine';
import { monthlyTdsEstimate } from './tax-calculation.engine';
import { STATUTORY_RATES } from '../config/statutory-rates';
import { roundAmount } from '../utils/payroll-format.util';

export interface PayrollCalcOptions {
  workingDaysInMonth?: number; // e.g., 26
  pfBasis?: 'BASIC' | 'GROSS'; // default BASIC (as requested)
  esiBasis?: 'BASIC' | 'GROSS'; // default BASIC
  taxEngineOptions?: any; // forwarded to tax engine
}

/**
 * attendance object:
 * {
 *   workingDays: number,
 *   presentDays: number,
 *   leaveDays: number,
 *   lopDays: number
 * }
 */
export function calculatePayrollEntry(
  profile: StaffSalaryProfile & { staffName?: string; role?: string },
  payScale: PayScale | undefined,
  attendance: { workingDays: number; presentDays: number; leaveDays: number; lopDays: number },
  opts?: PayrollCalcOptions,
): PayrollEntry {
  const workingDaysInMonth = opts?.workingDaysInMonth ?? attendance.workingDays ?? 26;
  const pfBasis = opts?.pfBasis ?? 'BASIC';
  const esiBasis = opts?.esiBasis ?? 'BASIC';

  // Determine gross: profile.grossOverride or payScale.defaultGross
  const gross = roundAmount(profile.grossOverride ?? payScale?.defaultGross ?? 0);

  // Salary split
  const split = splitSalary(gross, profile, payScale);

  // LOP calculation (use gross basis for LOP deduction unless policy supplied)
  const lopResult = calculateLop({
    grossMonthly: gross,
    basicMonthly: split.basic,
    workingDaysInMonth,
    lopDays: attendance.lopDays,
    policy: { perDayBasis: 'GROSS' },
  });

  // Statutory deductions
  // PF: by default on basic (per user instruction). Use profile override if exists.
  const pfPct = profile.deductionOverrides?.pfPct ?? STATUTORY_RATES.PF_EMPLOYEE_PCT ?? 0;
  const pfBase = pfBasis === 'BASIC' ? split.basic : gross;
  const pf = Math.round((pfPct / 100) * pfBase);

  // ESI
  const esiPct = profile.deductionOverrides?.esiPct ?? STATUTORY_RATES.ESI_EMPLOYEE_PCT ?? 0;
  const esiBase = esiBasis === 'BASIC' ? split.basic : gross;
  const esi = Math.round((esiPct / 100) * esiBase);

  // Other statutory/overrides
  const tdsOverride = profile.deductionOverrides?.tdsMonthly ?? 0;

  // Taxable monthly income: gross - (employee statutory contributions that are deductible from salary for tax purpose)
  // Simplified approach: taxable = gross - pf (employee)
  const monthlyTaxable = Math.max(0, gross - pf);

  const tdsMonthly =
    tdsOverride > 0 ? tdsOverride : monthlyTdsEstimate(monthlyTaxable, opts?.taxEngineOptions);

  // other deductions placeholder (loans, advances)
  const otherDeductions = 0;

  // aggregate deductions: include lop deduction as deduction (LOP is not a statutory deduction, but reduces payout)
  const deductionsArray = [
    { code: 'PF', label: 'Provident Fund', amount: pf, statutory: true },
    { code: 'ESI', label: 'Employee State Insurance', amount: esi, statutory: true },
    { code: 'TDS', label: 'TDS', amount: tdsMonthly, statutory: true },
  ];

  // total deductions
  const totalDeductions = pf + esi + tdsMonthly + otherDeductions + lopResult.lopDeduction;

  // net pay
  const netPay = roundAmount(gross - totalDeductions);

  // Compose PayrollEntry (fits model/payroll-entry.model.ts)
  const entry: PayrollEntry = {
    staffId: profile.staffId,
    staffName: profile.staffName ?? 'Unknown',
    role: profile.role ?? 'Unknown',
    attendance: {
      workingDays: workingDaysInMonth,
      presentDays: attendance.presentDays,
      leaveDays: attendance.leaveDays,
      lopDays: attendance.lopDays,
    },
    earnings: {
      basic: split.basic,
      hra: split.hra,
      allowances: split.allowancesBreakdown
        ? Object.keys(split.allowancesBreakdown).map((k) => ({
            code: k,
            label: k,
            amount: split.allowancesBreakdown![k],
            taxable: true,
          }))
        : [],
      gross: split.gross,
    } as any, // allowances type shaped here to match simple Allowance interface if needed
    deductions: {
      statutory: deductionsArray as any,
      other: [], // place to add loans/advances
      lop: lopResult.lopDeduction,
      total: totalDeductions,
    } as any,
    lopDeduction: lopResult.lopDeduction,
    netPay,
    status: 'PENDING',
  };

  return entry;
}
