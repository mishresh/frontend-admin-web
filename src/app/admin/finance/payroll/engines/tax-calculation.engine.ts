// src/app/admin/finance/payroll/engines/tax-calculation.engine.ts
/**
 * Tax (TDS) calculation engine (monthly TDS estimate)
 *
 * NOTES:
 *  - This is a simplified engine for demonstration and UI preview only.
 *  - It annualizes monthly taxable income, applies configured slabs (example slabs below),
 *    computes annual tax, divides by 12 to determine monthly TDS.
 *  - Real production should use a dedicated tax engine considering:
 *      - Deduction sections (80C, 80D), HRA exemptions, professional tax, monthly rebates,
 *      - Monthly projections and declarations.
 *
 * The slab table below is provided as **configuration** and must be kept up-to-date with government rules.
 */

export interface TaxSlab {
  upto?: number; // amount up to inclusive: if undefined, means "above previous"
  ratePct: number; // percentage for that slab (applied to slab portion)
  quickRebate?: number; // not used here - keep for extension
}

export interface TaxEngineOptions {
  slabs?: TaxSlab[];
  rebateLimitAnnual?: number; // e.g. rebate for low income
}

/**
 * Default sample slabs (example; update per finance rules).
 *  - 0 - 250000 : 0%
 *  - 250001 - 500000 : 5%
 *  - 500001 - 1000000 : 20%
 *  - >1000000 : 30%
 */
export const DEFAULT_SLABS: TaxSlab[] = [
  { upto: 250000, ratePct: 0 },
  { upto: 500000, ratePct: 5 },
  { upto: 1000000, ratePct: 20 },
  { upto: undefined, ratePct: 30 },
];

/**
 * Calculate annual tax using slabs.
 */
export function calcAnnualTax(taxableAnnual: number, slabs: TaxSlab[] = DEFAULT_SLABS): number {
  let remaining = taxableAnnual;
  let prevUpto = 0;
  let tax = 0;
  for (const slab of slabs) {
    if (slab.upto === undefined) {
      // top slab: apply rate on remaining
      tax += (remaining * slab.ratePct) / 100;
      break;
    } else {
      const slabRange = slab.upto - prevUpto;
      const taxableInThisSlab = Math.max(0, Math.min(remaining, slabRange));
      tax += (taxableInThisSlab * slab.ratePct) / 100;
      remaining -= taxableInThisSlab;
      prevUpto = slab.upto;
      if (remaining <= 0) break;
    }
  }
  return Math.max(0, Math.round(tax));
}

/**
 * Monthly TDS estimate.
 * - Inputs: monthlyTaxable (monthly taxable income)
 * - Approach: annualize monthlyTaxable * 12 => compute annual tax => divide by 12
 */
export function monthlyTdsEstimate(monthlyTaxable: number, options?: TaxEngineOptions): number {
  const slabs = options?.slabs ?? DEFAULT_SLABS;
  const annualTaxable = monthlyTaxable * 12;
  const annualTax = calcAnnualTax(annualTaxable, slabs);
  const monthly = Math.round(annualTax / 12);
  return monthly;
}
