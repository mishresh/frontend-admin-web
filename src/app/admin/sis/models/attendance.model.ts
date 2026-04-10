export type AttendanceStatus = 'PRESENT' | 'ABSENT';

export interface AttendanceRecord {
  studentId: string;
  status: AttendanceStatus;
}
