// src/app/admin/finance/payroll/engines/salary-split.engine.ts
/**
 * Salary split engine
 * -------------------
 * Given a gross monthly salary and either a PayScale definition or staff fixed components,
 * produce a deterministic breakdown of components:
 *  - basic
 *  - hra
 *  - allowances (array or aggregated)
 *
 * Behaviour (Indian school-focused):
 *  - If staff has fixedComponents (absolute numbers), respect them and assign remainder to allowances.
 *  - Else if payScale.components present (percentages) use them.
 *  - Otherwise fall back to sensible defaults: basic=60%, hra=20%, allowances=20%.
 *
 * This is pure logic, deterministic, and uses roundAmount() rounding from utils.
 */

import { PayScale } from '../models/pay-scale.model';
import { StaffSalaryProfile } from '../models/staff-salary-profile.model';
import { roundAmount } from '../utils/payroll-format.util';

export interface SalarySplitResult {
  basic: number;
  hra: number;
  allowancesTotal: number;
  allowancesBreakdown?: { [code: string]: number };
  gross: number;
}

/**
 * Options:
 *  - preferFixedComponents: if true, use profile.fixedAllowances (absolute)
 */
export function splitSalary(
  gross: number,
  profile?: StaffSalaryProfile,
  payScale?: PayScale,
  opts?: { preferFixedComponents?: boolean },
): SalarySplitResult {
  let basic = 0;
  let hra = 0;
  let allowancesTotal = 0;
  const allowancesBreakdown: { [code: string]: number } = {};

  // 1) If profile has explicit fixedAllowances and preferFixedComponents (or profile overrides),
  //    we will attempt to use those absolute numbers.
  if ((opts?.preferFixedComponents || profile?.fixedAllowances) && profile?.fixedAllowances) {
    // If fixedAllowances includes keys like BASIC/HRA, try to use them; otherwise allocate remainder.
    const fixed = profile.fixedAllowances;
    const fixedSum = Object.values(fixed).reduce((s, v) => s + (v || 0), 0);

    // heuristics: allow keys basic/hra/allowances; otherwise consider all fixed as allowances and compute basic/hra defaults.
    const hasBasic = 'basic' in fixed;
    const hasHra = 'hra' in fixed;

    if (hasBasic) basic = fixed['basic'];
    if (hasHra) hra = fixed['hra'];

    // allowances are the rest
    allowancesTotal = fixedSum - (basic + hra);
    if (allowancesTotal < 0) allowancesTotal = 0;

    // if basic/hra not provided, compute them from payScale or defaults using remaining proportion of gross
    const remainingForComputed = Math.max(0, gross - fixedSum);
    if (!hasBasic || !hasHra) {
      // compute from payScale or defaults
      const comps = payScale?.components;
      if (comps) {
        if (!hasBasic) basic = roundAmount((comps.basicPct / 100) * gross);
        if (!hasHra) hra = roundAmount((comps.hraPct / 100) * gross);
      } else {
        if (!hasBasic) basic = roundAmount(0.6 * gross);
        if (!hasHra) hra = roundAmount(0.2 * gross);
      }
      // put any leftover into allowancesTotal
      allowancesTotal +=
        remainingForComputed -
        (basic + hra - (hasBasic ? fixed['basic'] : 0) - (hasHra ? fixed['hra'] : 0));
      if (allowancesTotal < 0) allowancesTotal = 0;
    }

    // allowancesBreakdown copy
    Object.keys(fixed).forEach((k) => {
      allowancesBreakdown[k] = fixed[k];
    });

    // ensure gross reconciliation
    const reconciledGross = basic + hra + allowancesTotal;
    if (reconciledGross !== gross) {
      // Put small rounding difference into allowancesTotal
      allowancesTotal += gross - reconciledGross;
    }
  } else if (payScale && payScale.components) {
    // 2) Use payScale percentages
    const comps = payScale.components;
    basic = roundAmount((comps.basicPct / 100) * gross);
    hra = roundAmount((comps.hraPct / 100) * gross);
    allowancesTotal = gross - basic - hra;
  } else {
    // 3) Defaults
    basic = roundAmount(0.6 * gross);
    hra = roundAmount(0.2 * gross);
    allowancesTotal = gross - basic - hra;
  }

  // final reconciliation (ensure numbers add to gross)
  const total = basic + hra + allowancesTotal;
  if (total !== gross) {
    // adjust allowances to account for rounding drift
    allowancesTotal += gross - total;
  }

  return {
    basic,
    hra,
    allowancesTotal: roundAmount(allowancesTotal),
    allowancesBreakdown: Object.keys(allowancesBreakdown).length ? allowancesBreakdown : undefined,
    gross: roundAmount(gross),
  };
}
