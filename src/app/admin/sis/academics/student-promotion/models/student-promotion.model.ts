export type StudentStatus = 'ACTIVE' | 'INACTIVE' | 'REPEATER';
export type FeeStatus = 'PAID' | 'PENDING';
export type ResultStatus = 'PASS' | 'FAIL';

export interface PromotionContext {
  academicYear: string;
  fromClass: string;
  fromSection: string;
  toClass: string;
  toSection: string;
}

export interface StudentPromotionRow {
  id: string;
  name: string;
  admissionNo: string;
  gender: 'M' | 'F';

  currentClass: string;
  currentSection: string;

  status: StudentStatus;
  feeStatus: FeeStatus;
  resultStatus: ResultStatus;

  eligible: boolean;
  selected: boolean;

  targetClass: string;
  targetSection: string;

  remarks?: string;
}

export interface PromotionReviewSummary {
  totalLoaded: number;
  toPromote: number;
  excluded: number;
  overrides: number;
}
