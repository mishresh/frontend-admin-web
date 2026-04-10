export interface PayScale {
  id: string;
  name: string;
  effectiveFrom: string; // ISO
  effectiveTo?: string;

  components: {
    basicPct: number; // % of gross
    hraPct: number;
    allowancesPct: number;
  };

  defaultGross: number;
  notes?: string;
}
