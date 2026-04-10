// src/app/admin/sis/students/models/student.model.ts

/* ===================== GUARDIAN ===================== */

export interface GuardianBrief {
  id: string;

  /* Identity */
  name: string;
  relation?: 'FATHER' | 'MOTHER' | 'GUARDIAN' | string;

  /* Contact */
  mobile?: string;
  alternateMobile?: string;
  email?: string;

  /* Professional */
  occupation?: string;
  annualIncome?: number;

  /* Roles / Permissions */
  isPrimary?: boolean;
  emergencyContact?: boolean;
  pickupAllowed?: boolean;
  feeResponsible?: boolean;
  academicContact?: boolean;
}

/* ===================== ADDRESS ===================== */

export interface Address {
  addressLine?: string;
  city?: string;
  state?: string;
  pincode?: string;
}

/* ===================== DOCUMENT ===================== */

export interface StudentDocument {
  key: string; // birth_certificate
  label: string; // Birth Certificate

  category: 'STUDENT' | 'GUARDIAN';
  owner?: 'STUDENT' | 'FATHER' | 'MOTHER' | 'GUARDIAN';

  required: boolean;

  status: 'UPLOADED' | 'PENDING' | 'REJECTED';

  fileName?: string;
  uploadedAt?: string;

  verified?: boolean;
  verifiedBy?: string;
}
/* ===================== FEES ===================== */

export interface StudentFeesInfo {
  feePlan: string; // e.g. "Standard 2025–26"
  feeCategory?: string; // e.g. "General / RTE"
  academicYear: string;

  concessionType?: string; // e.g. "Sibling", "Staff"
  concessionValue?: number; // amount or %
  concessionMode?: 'AMOUNT' | 'PERCENT';
  concessionReason?: string;
  approvedBy?: string;

  totalFee?: number;
  paidAmount?: number;
  dueAmount?: number;
  lastPaymentDate?: string;

  feeResponsibleGuardian?: {
    id?: string;
    name: string;
    mobile?: string;
  };
}

/* ===================== ATTENDANCE ===================== */

export interface StudentAttendanceInfo {
  academicYear: string;

  totalWorkingDays?: number;
  presentDays?: number;
  absentDays?: number;
  leaveDays?: number;

  attendancePercent?: number;

  last7Days?: {
    present: number;
    absent: number;
    leave: number;
  };

  last30Days?: {
    present: number;
    absent: number;
    leave: number;
  };
}

/* ===================== HISTORY / AUDIT ===================== */

export type StudentHistoryCategory =
  | 'ADMISSION'
  | 'GUARDIAN'
  | 'FEES'
  | 'DOCUMENT'
  | 'ATTENDANCE'
  | 'STATUS'
  | 'UPDATE';

export interface StudentHistoryEvent {
  id: string;

  category: StudentHistoryCategory;

  action: string; // short title
  description: string; // human readable sentence

  performedBy: string; // Admin / System / Teacher
  performedAt: string; // ISO date
}

/* ===================== STUDENT ===================== */

export interface StudentModel {
  id: string;
  admissionNo: string;

  /* Name */
  firstName: string;
  middleName?: string;
  lastName: string;

  /* Personal */
  gender: 'MALE' | 'FEMALE' | 'OTHER';
  dob: string;
  bloodGroup?: string;

  category?: string;
  religion?: string;
  motherTongue?: string;
  medicalNotes?: string;
  hasDisability?: boolean;

  /* Enrollment */
  academicYear: string;
  classId: string;
  sectionId: string;
  rollNo?: string;
  house?: string;
  medium?: string;
  admissionType?: 'NEW' | 'TRANSFER';
  admissionDate?: string;

  /* Status */
  status: 'ACTIVE' | 'INACTIVE' | 'ALUMNI';

  /* Address */
  currentAddress?: Address;
  permanentAddress?: Address;

  /* Guardians */
  primaryGuardian?: {
    id?: string;
    name: string;
    mobile: string;
  };
  guardians?: GuardianBrief[];

  /* Documents */
  documents?: StudentDocument[];

  /* fees */
  fees?: StudentFeesInfo;

  /* attendance */
  attendance?: StudentAttendanceInfo;

  /* history */
  history?: StudentHistoryEvent[];

  /* Media */
  photoUrl?: string;

  /* Audit */
  createdAt: string;
}
