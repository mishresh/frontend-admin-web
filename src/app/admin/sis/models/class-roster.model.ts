export interface RosterStudent {
  id: string;
  admissionNo: string;
  studentName: string;
  firstName?: string;
  lastName?: string;
  photoUrl?: string;
  gender?: 'MALE' | 'FEMALE' | 'OTHER';
  dob?: string;
  rollNo?: string;
  primaryGuardian?: { id: string; name: string; mobile?: string };
  tags?: string[]; // e.g., ['PICKUP', 'EMERGENCY']
  attendanceToday?: 'P' | 'A' | null;
  feeStatus?: 'OK' | 'DUE';
  docsPending?: number;
}
