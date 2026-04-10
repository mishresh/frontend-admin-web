/* ============================================================
 * VidyarthiLekha – Staff Domain Model
 * Scope: UI / Frontend (Backend agnostic)
 * ============================================================
 */

/* ===================== ENUMS ===================== */

export type StaffRole =
  | 'TEACHER'
  | 'ADMIN'
  | 'HR'
  | 'SUPPORT'
  | 'PRINCIPAL'
  | 'ACCOUNTANT'
  | 'TRANSPORT'
  | 'LIBRARIAN'
  | 'COUNSELLOR';

export type EmploymentType = 'PERMANENT' | 'CONTRACT' | 'TEMPORARY' | 'PART_TIME';

export type StaffStatus =
  | 'ONBOARDING'
  | 'ACTIVE'
  | 'ON_LEAVE'
  | 'INACTIVE'
  | 'RESIGNED'
  | 'TERMINATED';

export type Gender = 'MALE' | 'FEMALE' | 'OTHER' | 'UNSPECIFIED';

/* ===================== SUPPORT MODELS ===================== */

export interface Address {
  line1: string;
  line2?: string;
  city: string;
  state: string;
  pincode: string;
  country: string;
}

export interface EmergencyContact {
  name: string;
  relation: string;
  mobile: string;
}

export interface Qualification {
  level:
    | 'HIGHER_SECONDARY'
    | 'GRADUATION'
    | 'POST_GRADUATION'
    | 'DIPLOMA'
    | 'B_ED'
    | 'M_ED'
    | 'PH_D'
    | 'OTHER';
  subject: string;
  university: string;
  yearOfPassing: number;
  percentage?: number;
  documentUrl?: string;
  verified?: boolean;
}

export interface DocumentRecord {
  type:
    | 'AADHAAR'
    | 'PAN'
    | 'ADDRESS_PROOF'
    | 'EDUCATION_CERTIFICATE'
    | 'CTET_CERTIFICATE'
    | 'EXPERIENCE_CERTIFICATE'
    | 'APPOINTMENT_LETTER'
    | 'POLICE_VERIFICATION'
    | 'MEDICAL_CERTIFICATE'
    | 'BANK_PROOF'
    | 'PHOTO'
    | 'OTHER';
  fileName: string;
  url?: string;
  uploadedAt?: string;
  verified: boolean;
  verifiedAt?: string;
}

export type ClassRole = 'CLASS_TEACHER' | 'SUBJECT_TEACHER' | 'ASSISTANT';

export interface ClassAssignment {
  academicYear: string; // ✅ REQUIRED
  classId: string;
  section: string;
  role: ClassRole;
  subject?: string;
}

/* ===================== MAIN STAFF MODEL ===================== */

export interface StaffModel {
  mobile: string;
  classes: never[];
  /* ---------- Core Identity ---------- */
  id: string;
  employeeId: string;

  firstName: string;
  middleName?: string;
  lastName?: string;
  displayName: string;

  gender?: Gender;
  dateOfBirth?: string;

  photoUrl?: string | null;

  /* ---------- Contact ---------- */
  primaryMobile: string;
  alternateMobile?: string;

  primaryEmail?: string;
  alternateEmail?: string;

  presentAddress?: Address;
  permanentAddress?: Address;

  emergencyContact?: EmergencyContact;

  /* ---------- Government / IDs (Masked in UI) ---------- */
  aadhaarMasked?: string; // **** **** 1234
  panMasked?: string;
  voterId?: string;
  passportNumber?: string;

  /* ---------- Employment ---------- */
  role: StaffRole;
  department?: string;
  designation?: string;

  employmentType?: EmploymentType;
  dateOfJoining?: string;
  probationEndDate?: string;
  confirmationDate?: string;

  reportingToStaffId?: string;

  status: StaffStatus;

  /* ---------- Teaching (Conditional) ---------- */
  teacherType?: 'PRT' | 'TGT' | 'PGT' | 'PRE_PRIMARY';
  subjects?: string[];
  classAssignments?: ClassAssignment[];

  ctetQualified?: boolean;
  ctetYear?: number;
  ctetCertificateUrl?: string;

  totalTeachingExperienceYears?: number;

  qualifications?: Qualification[];

  /* ---------- Payroll (Optional UI section) ---------- */
  bankName?: string;
  bankAccountMasked?: string;
  ifscCode?: string;

  pfNumber?: string;
  uanNumber?: string;

  /* ---------- Documents & Onboarding ---------- */
  documents?: DocumentRecord[];

  onboardingCompleted?: boolean;

  /* ---------- Portal Access ---------- */
  portalAccessEnabled?: boolean;
  username?: string;
  loginMethod?: 'OTP' | 'PASSWORD';
  lastLoginAt?: string;

  /* ---------- Audit ---------- */
  createdAt: string;
  updatedAt?: string;
  createdBy?: string;
}
