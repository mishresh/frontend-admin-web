import { StudentPromotionRow } from '../models/student-promotion.model';

export function isEligible(s: StudentPromotionRow): boolean {
  return s.status === 'ACTIVE' && s.resultStatus === 'PASS';
}

export function nextClass(cls: string): string {
  return `${Number(cls) + 1}`;
}
