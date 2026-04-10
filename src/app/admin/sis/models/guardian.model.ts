export type GuardianRelation = 'FATHER' | 'MOTHER' | 'GUARDIAN' | 'OTHER';

export interface GuardianStudentLink {
  studentId: string;
  studentName: string;
  admissionNo: string;
  classSection?: string;

  relation: GuardianRelation;

  isPrimary: boolean;
  emergencyContact: boolean;
  pickupAllowed: boolean;
  feeResponsible: boolean;
  academicResponsible: boolean;
}

export interface GuardianDocument {
  type: 'AADHAAR' | 'AUTH_LETTER';
  uploadedAt: string;
  status: 'UPLOADED' | 'VERIFIED' | 'REJECTED';
}

export interface GuardianModel {
  id: string;
  name: string;
  mobile: string;
  alternateMobile?: string;
  email?: string;

  notes?: string;

  portalAccess: boolean;
  status: 'ACTIVE' | 'INACTIVE';

  students: GuardianStudentLink[];
  documents?: GuardianDocument[];

  createdAt: string;
  updatedAt: string;
}
