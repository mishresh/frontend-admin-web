export type Gender = 'MALE' | 'FEMALE' | 'OTHER';
export type GuardianRelation = 'FATHER' | 'MOTHER' | 'GUARDIAN';

export interface AdmissionDocument {
  type: string;
  required?: boolean;
  file?: File;
}

export interface GuardianPayload {
  name: string;
  relation: GuardianRelation;
  phone: string;
  alternatePhone?: string;
  email?: string;

  occupation?: string;
  annualIncome?: string;

  isPrimary: boolean;
  emergencyContact: boolean;
  pickupAllowed: boolean;
  feeResponsible: boolean;
  academicResponsible: boolean;
}

// Extended type for form data that includes guardianId for existing guardians
export interface GuardianFormData extends GuardianPayload {
  guardianId?: string; // For existing guardians
}

export interface AdmissionDraft {
  student: {
    firstName: string;
    middleName?: string;
    lastName: string;
    gender: Gender;
    dob: string;
    bloodGroup?: string;
    aadhaar?: string;
    religion?: string;
    category?: string;
    nationality?: string;
    motherTongue?: string;
    address: {
      current: string;
      permanent: string;
      city: string;
      state: string;
      pincode: string;
    };
    previousSchool?: {
      schoolName: string;
      board: string;
      lastClass: string;
      reason?: string;
    } | null;
  };

  enrollment: {
    academicYear: string;
    classId: string;
    sectionId: string;
    admissionType: string;
    admissionDate: string;
    admissionNumber?: string;
    rollNumber?: string;
    house?: string;
    medium?: string;
  };

  guardians: GuardianFormData[];
  documents: AdmissionDocument[];

  fees: {
    plan: string;
    category: string;
    concessionAmount?: string;
    concessionReason?: string;
    paid: boolean;
  };

  status: 'DRAFT' | 'SUBMITTED';
}
