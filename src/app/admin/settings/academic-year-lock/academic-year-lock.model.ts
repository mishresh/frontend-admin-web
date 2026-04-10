export interface AcademicYearLockRow {
  year: string;
  locked: boolean;
  lockedAt?: string;
  lockedBy?: string;
}

export interface AcademicYearLockState {
  years: AcademicYearLockRow[];
  loading: boolean;
}
