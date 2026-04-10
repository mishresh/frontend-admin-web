// src/app/admin/shared/utils/academic-year.util.ts

export const LOCKED_ACADEMIC_YEARS: string[] = ['2023-24'];

export function isAcademicYearLocked(year: string): boolean {
  return LOCKED_ACADEMIC_YEARS.includes(year);
}
