export interface FeeStructure {
  id: string;

  name: string;
  academicYear: string;

  structureType: 'ANNUAL' | 'TERM' | 'MONTHLY';
  effectiveFrom: string;

  applicableClasses: string[];

  components: FeeComponent[];
  installments?: FeeInstallment[];

  lateFeeRule?: LateFeeRule;

  concessions?: {
    siblingDiscount: number;
    staffChildDiscount: number;
  };

  internalNotes?: string;

  status: 'DRAFT' | 'ACTIVE' | 'ARCHIVED';
  usedForDemand?: boolean; // 🔒 IMMUTABLE FLAG

  createdAt: string;
  updatedAt?: string;
}

export interface FeeComponent {
  id: string;
  code: string;
  name: string;
  amount: number;
  mandatory: boolean;

  chargeType: 'RECURRING' | 'ONE_TIME'; // ✅ ADMISSION FEE SUPPORT
}

export interface FeeInstallment {
  id: string;
  label: string;
  dueDate: string;
  amount: number;
}

export interface LateFeeRule {
  graceDays: number;
  penaltyType: 'FIXED' | 'PERCENTAGE';
  penaltyValue: number;
}
