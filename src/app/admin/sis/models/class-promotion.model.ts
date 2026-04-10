export type StaffPromotionStatus = 'PENDING' | 'COPIED' | 'SKIPPED';

export interface StaffClassAssignment {
  academicYear: string;
  classId: string;
  section: string;
  role: 'CLASS_TEACHER' | 'SUBJECT_TEACHER';
  subject?: string;
}

export interface StaffPromotionRow {
  staffId: string;
  employeeId: string;
  displayName: string;

  fromAssignments: StaffClassAssignment[];

  selected: boolean;

  targetAssignments: StaffClassAssignment[];
  status: StaffPromotionStatus;
  reason?: string;
}
