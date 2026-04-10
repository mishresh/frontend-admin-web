// src/app/admin/sis/applicants/models/applicant.model.ts

export type ApplicantStatus = 'DRAFT' | 'SUBMITTED' | 'VERIFIED' | 'APPROVED' | 'REJECTED';

export type DocumentStatus = 'PENDING' | 'VERIFIED' | 'REJECTED' | 'MISSING';

export interface ApplicantDocument {
  type: string;
  required: boolean;
  uploaded: boolean;
  status: DocumentStatus;
}

export interface ApplicantModel {
  id: string;
  applicantNo: string;

  studentName: string;
  dob: string;
  gender: 'MALE' | 'FEMALE' | 'OTHER';

  appliedClass: string;
  academicYear: string;

  guardianName: string;
  mobile: string;

  admissionType: string;
  admissionDate: string;

  documents: ApplicantDocument[];

  status: ApplicantStatus;
  createdAt: string;
}
