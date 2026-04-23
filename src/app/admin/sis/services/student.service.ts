import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { HttpClient, HttpParams } from '@angular/common/http';
import { StudentModel } from '../models/student.model';
import { AdmissionDraft } from '../models/admission.model';

interface StudentApiListItem {
  id: string;
  admission_no: string;
  first_name: string;
  last_name: string;
  status: string;
  created_at: string;
  class_id: string;
  section_id: string;
  guardian_name?: string;
  guardian_phone?: string;
  total_count?: string;
}

interface StudentsListResponse {
  items: StudentApiListItem[];
  total: number;
  page: number;
  size: number;
}

interface StudentsListView {
  items: StudentModel[];
  total: number;
  page: number;
  size: number;
}

interface PrimaryGuardianApi {
  name?: string;
  phone?: string;
  email?: string;
  address?: string;
  relation?: string;
}

interface StudentDocumentsApi {
  birthCertificate?: string | null;
  aadhaarCard?: string | null;
  guardianAadhaar?: string | null;
  transferCertificate?: string | null;
  [key: string]: string | null | undefined;
}

interface ApplicantDetailResponse {
  id: string;
  firstName: string;
  lastName: string;
  admissionNo: string;
  classId: string;
  sectionId: string;
  academicYear?: string;
  status: string;
  photoUrl?: string;
  gender?: string;
  dob?: string;
  address?: string;
  primaryGuardian?: PrimaryGuardianApi;
  documents?: StudentDocumentsApi;
}

@Injectable({ providedIn: 'root' })
export class StudentService {
  private readonly API_BASE = 'http://localhost:3000/api';
  private readonly TENANT_ID = '2dfdeb6b-fa9b-4cf3-9eee-823e8683ada9';

  private store = new BehaviorSubject<StudentModel[]>([
    /* ================= NURSERY ================= */

    {
      /* ===================== BASIC ===================== */
      id: 's-n-001',
      admissionNo: 'ADM-N-001',

      /* ===================== NAME ===================== */
      firstName: 'Gaurav',
      middleName: '',
      lastName: 'Mishra',

      /* ===================== PERSONAL ===================== */
      gender: 'MALE',
      dob: '2021-04-12',
      bloodGroup: 'O+',

      category: 'GENERAL',
      religion: 'HINDU',
      motherTongue: 'Hindi',
      medicalNotes: 'Mild dust allergy',
      hasDisability: false,

      /* ===================== ENROLLMENT ===================== */
      academicYear: '2025-26',
      classId: 'NURSERY',
      sectionId: 'A',
      rollNo: '12',
      house: 'BLUE',
      medium: 'ENGLISH',
      admissionType: 'NEW',
      admissionDate: '2025-06-01',

      /* ===================== STATUS ===================== */
      status: 'ACTIVE',

      /* ===================== ADDRESS ===================== */
      currentAddress: {
        addressLine: 'Flat 202, Green Residency',
        city: 'Lucknow',
        state: 'Uttar Pradesh',
        pincode: '226010',
      },

      permanentAddress: {
        addressLine: 'Village Rampur',
        city: 'Barabanki',
        state: 'Uttar Pradesh',
        pincode: '225001',
      },

      /* ===================== PRIMARY GUARDIAN ===================== */
      primaryGuardian: {
        id: 'g-101',
        name: 'N.K. Mishra',
        mobile: '9000011111',
      },

      /* ===================== GUARDIANS ===================== */
      guardians: [
        {
          id: 'g-101',
          name: 'N.K. Mishra',
          relation: 'FATHER',
          mobile: '9000011111',
          alternateMobile: '9000099999',
          email: 'nk.mishra@gmail.com',
          occupation: 'Business',
          annualIncome: 800000,

          isPrimary: true,
          emergencyContact: true,
          pickupAllowed: true,
          feeResponsible: true,
          academicContact: true,
        },
        {
          id: 'g-102',
          name: 'Sunita Mishra',
          relation: 'MOTHER',
          mobile: '9000022222',
          email: 'sunita.mishra@gmail.com',
          occupation: 'Homemaker',
          annualIncome: 0,

          isPrimary: false,
          emergencyContact: false,
          pickupAllowed: true,
          feeResponsible: false,
          academicContact: true,
        },
      ],

      /* ===================== DOCUMENTS ===================== */
      documents: [
        {
          key: 'birth_certificate',
          label: 'Birth Certificate',
          category: 'STUDENT',
          owner: 'STUDENT',
          required: true,
          status: 'UPLOADED',
          fileName: 'gaurav_birth_certificate.pdf',
          uploadedAt: '2025-06-02',
          verified: true,
          verifiedBy: 'Admin',
        },
        {
          key: 'aadhaar_student',
          label: 'Aadhaar (Student)',
          category: 'STUDENT',
          owner: 'STUDENT',
          required: true,
          status: 'UPLOADED',
          fileName: 'gaurav_aadhaar.pdf',
          uploadedAt: '2025-06-02',
          verified: true,
          verifiedBy: 'Admin',
        },
        {
          key: 'aadhaar_father',
          label: 'Aadhaar (Father)',
          category: 'GUARDIAN',
          owner: 'FATHER',
          required: true,
          status: 'UPLOADED',
          fileName: 'nk_mishra_aadhaar.pdf',
          uploadedAt: '2025-06-03',
          verified: true,
          verifiedBy: 'Admin',
        },
        {
          key: 'address_proof',
          label: 'Address Proof',
          category: 'GUARDIAN',
          owner: 'FATHER',
          required: false,
          status: 'PENDING',
        },
      ],

      /* ===================== FEES ===================== */
      fees: {
        feePlan: 'Nursery Standard',
        feeCategory: 'GENERAL',
        academicYear: '2025-26',

        concessionType: 'SIBLING',
        concessionValue: 10,
        concessionMode: 'PERCENT',
        concessionReason: 'Sibling studying in same school',
        approvedBy: 'Accounts Admin',

        totalFee: 30000,
        paidAmount: 15000,
        dueAmount: 15000,
        lastPaymentDate: '2025-06-15',

        feeResponsibleGuardian: {
          id: 'g-101',
          name: 'N.K. Mishra',
          mobile: '9000011111',
        },
      },

      /* ===================== ATTENDANCE ===================== */
      attendance: {
        academicYear: '2025-26',

        totalWorkingDays: 120,
        presentDays: 102,
        absentDays: 14,
        leaveDays: 4,

        attendancePercent: 85,

        last7Days: {
          present: 6,
          absent: 1,
          leave: 0,
        },

        last30Days: {
          present: 22,
          absent: 6,
          leave: 2,
        },
      },

      /* ===================== HISTORY / AUDIT ===================== */
      history: [
        {
          id: 'h-001',
          category: 'ADMISSION',
          action: 'Admission Created',
          description: 'New admission created for student Gaurav Mishra.',
          performedBy: 'Admin',
          performedAt: '2025-06-01T09:00:00',
        },
        {
          id: 'h-002',
          category: 'GUARDIAN',
          action: 'Primary Guardian Linked',
          description: 'Father N.K. Mishra linked as primary guardian.',
          performedBy: 'Admin',
          performedAt: '2025-06-01T09:15:00',
        },
        {
          id: 'h-003',
          category: 'DOCUMENT',
          action: 'Documents Uploaded',
          description: 'Birth Certificate and Aadhaar uploaded for Gaurav Mishra.',
          performedBy: 'Admin',
          performedAt: '2025-06-02T10:30:00',
        },
        {
          id: 'h-004',
          category: 'FEES',
          action: 'Fee Plan Assigned',
          description: 'Nursery Standard fee plan assigned to Gaurav Mishra.',
          performedBy: 'Accounts Admin',
          performedAt: '2025-06-02T12:00:00',
        },
        {
          id: 'h-005',
          category: 'STATUS',
          action: 'Student Activated',
          description: 'Student Gaurav Mishra marked as ACTIVE.',
          performedBy: 'Admin',
          performedAt: '2025-06-15T08:05:00',
        },
      ],

      /* ===================== MEDIA ===================== */
      photoUrl: 'https://dummyimages.school/gaurav_mishra.jpg',

      /* ===================== AUDIT ===================== */
      createdAt: '2025-06-01T09:00:00Z',
    },

    /* ================= NURSERY ================= */
    {
      /* ===================== BASIC ===================== */
      id: 's-n-099',
      admissionNo: 'ADM-N-001',

      /* ===================== NAME ===================== */
      firstName: 'Ayaan',
      middleName: '',
      lastName: 'Khan',

      /* ===================== PERSONAL ===================== */
      gender: 'MALE',
      dob: '2021-04-12',
      bloodGroup: 'O+',

      category: 'GENERAL',
      religion: 'ISLAM',
      motherTongue: 'Urdu',
      medicalNotes: 'Mild dust allergy',
      hasDisability: false,

      /* ===================== ENROLLMENT ===================== */
      academicYear: '2025-26',
      classId: 'NURSERY',
      sectionId: 'A',
      rollNo: '12',
      house: 'BLUE',
      medium: 'ENGLISH',
      admissionType: 'NEW',
      admissionDate: '2025-06-01',

      /* ===================== STATUS ===================== */
      status: 'ACTIVE',

      /* ===================== ADDRESS ===================== */
      currentAddress: {
        addressLine: 'Flat 202, Green Residency',
        city: 'Lucknow',
        state: 'Uttar Pradesh',
        pincode: '226010',
      },

      permanentAddress: {
        addressLine: 'Village Rampur, Near Masjid',
        city: 'Barabanki',
        state: 'Uttar Pradesh',
        pincode: '225001',
      },

      /* ===================== PRIMARY GUARDIAN ===================== */
      primaryGuardian: {
        id: 'g-101',
        name: 'Imran Khan',
        mobile: '9000011111',
      },

      /* ===================== GUARDIANS ===================== */
      guardians: [
        {
          id: 'g-101',
          name: 'Imran Khan',
          relation: 'FATHER',
          mobile: '9000011111',
          alternateMobile: '9000099999',
          email: 'imran.khan@gmail.com',
          occupation: 'Business',
          annualIncome: 800000,

          isPrimary: true,
          emergencyContact: true,
          pickupAllowed: true,
          feeResponsible: true,
          academicContact: true,
        },
        {
          id: 'g-102',
          name: 'Ayesha Khan',
          relation: 'MOTHER',
          mobile: '9000022222',
          email: 'ayesha.khan@gmail.com',
          occupation: 'Homemaker',
          annualIncome: 0,

          isPrimary: false,
          emergencyContact: false,
          pickupAllowed: true,
          feeResponsible: false,
          academicContact: true,
        },
      ],

      /* ===================== DOCUMENTS ===================== */
      documents: [
        {
          key: 'birth_certificate',
          label: 'Birth Certificate',
          category: 'STUDENT',
          owner: 'STUDENT',
          required: true,
          status: 'UPLOADED',
          fileName: 'ayaan_birth_certificate.pdf',
          uploadedAt: '2025-06-02',
          verified: true,
          verifiedBy: 'Admin',
        },
        {
          key: 'aadhaar_student',
          label: 'Aadhaar (Student)',
          category: 'STUDENT',
          owner: 'STUDENT',
          required: true,
          status: 'UPLOADED',
          fileName: 'ayaan_aadhaar.pdf',
          uploadedAt: '2025-06-02',
          verified: true,
          verifiedBy: 'Admin',
        },
        {
          key: 'aadhaar_father',
          label: 'Aadhaar (Father)',
          category: 'GUARDIAN',
          owner: 'FATHER',
          required: true,
          status: 'UPLOADED',
          fileName: 'imran_khan_aadhaar.pdf',
          uploadedAt: '2025-06-03',
          verified: true,
          verifiedBy: 'Admin',
        },
        {
          key: 'address_proof',
          label: 'Address Proof',
          category: 'GUARDIAN',
          owner: 'FATHER',
          required: false,
          status: 'PENDING',
        },
      ],

      /* ===================== FEES ===================== */
      fees: {
        feePlan: 'Nursery Standard',
        feeCategory: 'GENERAL',
        academicYear: '2025-26',

        concessionType: 'SIBLING',
        concessionValue: 10,
        concessionMode: 'PERCENT',
        concessionReason: 'Sibling studying in same school',
        approvedBy: 'Accounts Admin',

        totalFee: 30000,
        paidAmount: 15000,
        dueAmount: 15000,
        lastPaymentDate: '2025-06-15',

        feeResponsibleGuardian: {
          id: 'g-101',
          name: 'Imran Khan',
          mobile: '9000011111',
        },
      },

      /* ===================== ATTENDANCE ===================== */
      attendance: {
        academicYear: '2025-26',

        totalWorkingDays: 120,
        presentDays: 102,
        absentDays: 14,
        leaveDays: 4,

        attendancePercent: 85,

        last7Days: {
          present: 6,
          absent: 1,
          leave: 0,
        },

        last30Days: {
          present: 22,
          absent: 6,
          leave: 2,
        },
      },

      /* ===================== HISTORY / AUDIT ===================== */
      history: [
        {
          id: 'h-001',
          category: 'ADMISSION',
          action: 'Admission Created',
          description: 'New admission created for student Ayaan Khan.',
          performedBy: 'Admin',
          performedAt: '2025-06-01T09:00:00',
        },
        {
          id: 'h-002',
          category: 'GUARDIAN',
          action: 'Primary Guardian Linked',
          description: 'Father Imran Khan linked as primary guardian.',
          performedBy: 'Admin',
          performedAt: '2025-06-01T09:15:00',
        },
        {
          id: 'h-003',
          category: 'DOCUMENT',
          action: 'Documents Uploaded',
          description: 'Birth Certificate and Aadhaar uploaded.',
          performedBy: 'Admin',
          performedAt: '2025-06-02T10:30:00',
        },
        {
          id: 'h-004',
          category: 'DOCUMENT',
          action: 'Documents Verified',
          description: 'All mandatory documents verified.',
          performedBy: 'Admin',
          performedAt: '2025-06-02T11:00:00',
        },
        {
          id: 'h-005',
          category: 'FEES',
          action: 'Fee Plan Assigned',
          description: 'Nursery Standard fee plan assigned for 2025–26.',
          performedBy: 'Accounts Admin',
          performedAt: '2025-06-02T12:00:00',
        },
        {
          id: 'h-006',
          category: 'FEES',
          action: 'Payment Received',
          description: 'First installment of ₹15,000 received.',
          performedBy: 'Accounts Admin',
          performedAt: '2025-06-15T10:00:00',
        },
        {
          id: 'h-007',
          category: 'ATTENDANCE',
          action: 'Attendance Tracking Started',
          description: 'Attendance tracking started for academic year 2025–26.',
          performedBy: 'System',
          performedAt: '2025-06-15T08:00:00',
        },
        {
          id: 'h-008',
          category: 'STATUS',
          action: 'Student Activated',
          description: 'Student Ayaan Khan marked as ACTIVE.',
          performedBy: 'Admin',
          performedAt: '2025-06-15T08:05:00',
        },
      ],

      /* ===================== MEDIA ===================== */
      photoUrl: 'https://dummyimages.school/ayaan_khan.jpg',

      /* ===================== AUDIT ===================== */
      createdAt: '2025-06-01T09:00:00Z',
    },

    /* ================= LKG ================= */

    {
      id: 's-lkg-001',
      admissionNo: 'ADM-LKG-001',
      firstName: 'Diya',
      lastName: 'Sharma',
      gender: 'FEMALE',
      dob: '2020-06-15',
      classId: 'LKG',
      sectionId: 'B',
      academicYear: '2025-26',
      status: 'ACTIVE',
      createdAt: '2025-06-01T09:10:00Z',
      primaryGuardian: {
        id: 'g-001',
        name: 'Rohit Sharma',
        mobile: '9876543210',
      },
      guardians: [
        {
          id: 'g-001',
          name: 'Rohit Sharma',
          relation: 'FATHER',
          mobile: '9876543210',
          email: 'rohit@gmail.com',
          occupation: 'IT Engineer',
          annualIncome: 1200000,
          isPrimary: true,
          emergencyContact: true,
          pickupAllowed: true,
          feeResponsible: true,
          academicContact: true,
        },
        {
          id: 'g-002',
          name: 'Neha Sharma',
          relation: 'MOTHER',
          mobile: '9876500000',
          occupation: 'Teacher',
          annualIncome: 600000,
          pickupAllowed: true,
        },
      ],
      documents: [
        {
          key: 'aadhaar_student',
          label: 'Aadhaar (Student)',
          category: 'STUDENT',
          owner: 'STUDENT',
          required: true,
          status: 'UPLOADED',
          fileName: 'diya_aadhaar.pdf',
          uploadedAt: '2025-06-03',
          verified: true,
          verifiedBy: 'Admin',
        },
      ],
      fees: {
        feePlan: 'LKG Standard',
        academicYear: '2025-26',
        concessionType: 'Staff',
        concessionValue: 5000,
        concessionMode: 'AMOUNT',
        approvedBy: 'Principal',
        totalFee: 35000,
        paidAmount: 20000,
        dueAmount: 15000,
        lastPaymentDate: '2025-07-01',
        feeResponsibleGuardian: {
          name: 'Rohit Sharma',
          mobile: '9876543210',
        },
      },
    },

    /* ================= UKG ================= */

    {
      id: 's-ukg-001',
      admissionNo: 'ADM-UKG-001',
      firstName: 'Kabir',
      lastName: 'Mehta',
      gender: 'MALE',
      dob: '2019-09-08',
      classId: 'UKG',
      sectionId: 'A',
      academicYear: '2025-26',
      status: 'ACTIVE',
      createdAt: '2025-06-02T10:00:00Z',
      primaryGuardian: {
        id: 'g-003',
        name: 'Pooja Mehta',
        mobile: '9345678123',
      },
      fees: {
        feePlan: 'UKG Standard',
        academicYear: '2025-26',
        totalFee: 38000,
        paidAmount: 38000,
        dueAmount: 0,
        lastPaymentDate: '2025-06-20',
        feeResponsibleGuardian: {
          name: 'Pooja Mehta',
          mobile: '9345678123',
        },
      },
    },

    /* ================= CLASS 1 ================= */

    {
      id: 's-1-001',
      admissionNo: 'ADM-001',
      firstName: 'Aarav',
      lastName: 'Sharma',
      gender: 'MALE',
      dob: '2018-03-12',
      classId: '1',
      sectionId: 'A',
      rollNo: '1',
      house: 'Red',
      medium: 'English',
      academicYear: '2025-26',
      status: 'ACTIVE',
      createdAt: '2025-06-03T09:30:00Z',
      primaryGuardian: {
        id: 'g-004',
        name: 'Amit Sharma',
        mobile: '9988776655',
      },
      fees: {
        feePlan: 'Primary Standard',
        academicYear: '2025-26',
        concessionType: 'Sibling',
        concessionValue: 10,
        concessionMode: 'PERCENT',
        approvedBy: 'Principal',
        totalFee: 50000,
        paidAmount: 20000,
        dueAmount: 30000,
        lastPaymentDate: '2025-07-10',
        feeResponsibleGuardian: {
          name: 'Amit Sharma',
          mobile: '9988776655',
        },
      },
    },

    {
      id: 's-1-002',
      admissionNo: 'ADM-002',
      firstName: 'Ananya',
      lastName: 'Sharma',
      gender: 'FEMALE',
      dob: '2019-01-22',
      classId: '1',
      sectionId: 'A',
      rollNo: '2',
      house: 'Red',
      medium: 'English',
      academicYear: '2025-26',
      status: 'ACTIVE',
      createdAt: '2025-06-03T09:32:00Z',
    },

    /* ================= CLASS 2 ================= */

    {
      id: 's-2-001',
      admissionNo: 'ADM-010',
      firstName: 'Ishaan',
      lastName: 'Mehta',
      gender: 'MALE',
      dob: '2017-07-18',
      classId: '2',
      sectionId: 'B',
      rollNo: '5',
      house: 'Blue',
      medium: 'English',
      academicYear: '2025-26',
      status: 'ACTIVE',
      createdAt: '2025-06-04T10:15:00Z',
    },

    /* ================= CLASS 3 ================= */

    {
      id: 's-3-001',
      admissionNo: 'ADM-021',
      firstName: 'Riya',
      lastName: 'Verma',
      gender: 'FEMALE',
      dob: '2016-09-05',
      classId: '3',
      sectionId: 'C',
      rollNo: '12',
      house: 'Green',
      medium: 'English',
      academicYear: '2025-26',
      status: 'ACTIVE',
      createdAt: '2025-06-05T11:00:00Z',
    },

    /* ================= CLASS 4 ================= */

    {
      id: 's-4-001',
      admissionNo: 'ADM-045',
      firstName: 'Dev',
      lastName: 'Joshi',
      gender: 'MALE',
      dob: '2015-02-18',
      classId: '4',
      sectionId: 'A',
      rollNo: '3',
      house: 'Yellow',
      medium: 'Hindi',
      academicYear: '2025-26',
      status: 'ACTIVE',
      createdAt: '2025-06-06T10:40:00Z',
    },

    /* ================= CLASS 5 ================= */

    {
      id: 's-5-001',
      admissionNo: 'ADM-078',
      firstName: 'Kunal',
      lastName: 'Singh',
      gender: 'MALE',
      dob: '2014-11-30',
      classId: '5',
      sectionId: 'A',
      rollNo: '7',
      house: 'Yellow',
      medium: 'Hindi',
      academicYear: '2025-26',
      status: 'ACTIVE',
      createdAt: '2025-06-08T12:45:00Z',
    },

    /* ================= CLASS 6 ================= */

    {
      id: 's-6-001',
      admissionNo: 'ADM-102',
      firstName: 'Mira',
      lastName: 'Patel',
      gender: 'FEMALE',
      dob: '2013-08-09',
      classId: '6',
      sectionId: 'B',
      rollNo: '9',
      house: 'Blue',
      medium: 'English',
      academicYear: '2025-26',
      status: 'ACTIVE',
      createdAt: '2025-06-10T13:20:00Z',
    },

    /* ================= CLASS 7 ================= */

    {
      id: 's-7-001',
      admissionNo: 'ADM-145',
      firstName: 'Yash',
      lastName: 'Rathore',
      gender: 'MALE',
      dob: '2012-12-01',
      classId: '7',
      sectionId: 'C',
      rollNo: '11',
      house: 'Green',
      medium: 'English',
      academicYear: '2025-26',
      status: 'ACTIVE',
      createdAt: '2025-06-12T14:10:00Z',
    },

    /* ================= CLASS 8 ================= */

    {
      id: 's-8-001',
      admissionNo: 'ADM-188',
      firstName: 'Sneha',
      lastName: 'Iyer',
      gender: 'FEMALE',
      dob: '2011-06-22',
      classId: '8',
      sectionId: 'A',
      rollNo: '6',
      house: 'Red',
      medium: 'English',
      academicYear: '2025-26',
      status: 'ACTIVE',
      createdAt: '2025-06-15T09:00:00Z',
    },

    /* ================= ALUMNI ================= */

    {
      id: 's-al-001',
      admissionNo: 'ADM-055',
      firstName: 'Rohit',
      lastName: 'Kumar',
      gender: 'MALE',
      dob: '2010-05-15',
      classId: '8',
      sectionId: 'A',
      academicYear: '2022-23',
      status: 'ALUMNI',
      createdAt: '2022-04-01T08:00:00Z',
    },
  ]);

  constructor(private http: HttpClient) {}

  getStudents(page: number, size: number): Observable<StudentsListView> {
    const params = new HttpParams()
      .set('page', String(page))
      .set('size', String(size))
      .set('tenantId', this.TENANT_ID);

    return this.http
      .get<StudentsListResponse>(`${this.API_BASE}/students`, { params })
      .pipe(
        map((response) => ({
          ...response,
          items: response.items.map((item) => this.mapListItem(item)),
        })),
        catchError((error) => {
          return throwError(() => error);
        }),
      );
  }

  getStudentById(id: string): Observable<StudentModel> {
    return this.http.get<ApplicantDetailResponse>(`${this.API_BASE}/applicants/${id}`).pipe(
      map((response) => this.mapApplicantDetail(response)),
      catchError((error) => {
        return throwError(() => error);
      }),
    );
  }

  private mapListItem(item: StudentApiListItem): StudentModel {
    return {
      id: item.id,
      admissionNo: item.admission_no,
      firstName: item.first_name,
      lastName: item.last_name,
      gender: this.normalizeGender(undefined),
      dob: '',
      academicYear: '',
      classId: item.class_id || '',
      sectionId: item.section_id || '',
      status: (item.status as StudentModel['status']) || 'ACTIVE',
      createdAt: item.created_at || new Date().toISOString(),
      primaryGuardian: {
        name: item.guardian_name || '-',
        mobile: item.guardian_phone,
      },
      guardians: item.guardian_name
        ? [
            {
              id: '',
              name: item.guardian_name,
              mobile: item.guardian_phone,
              relation: 'GUARDIAN',
            },
          ]
        : [],
    } as StudentModel;
  }

  private mapApplicantDetail(response: ApplicantDetailResponse): StudentModel {
    const documents = this.buildDocumentList(response.documents || {});
    const primaryGuardian = response.primaryGuardian
      ? {
          id: '',
          name: response.primaryGuardian.name || '-',
          mobile: response.primaryGuardian.phone || '',
        }
      : undefined;

    return {
      id: response.id,
      admissionNo: response.admissionNo,
      firstName: response.firstName,
      lastName: response.lastName,
      gender: this.normalizeGender(response.gender),
      dob: response.dob || '',
      academicYear: response.academicYear || '',
      classId: response.classId || '',
      sectionId: response.sectionId || '',
      status: (response.status as StudentModel['status']) || 'ACTIVE',
      photoUrl: response.photoUrl,
      currentAddress: response.address
        ? {
            addressLine: response.address,
          }
        : undefined,
      permanentAddress: response.address
        ? {
            addressLine: response.address,
          }
        : undefined,
      primaryGuardian,
      guardians: response.primaryGuardian
        ? [
            {
              id: '',
              name: response.primaryGuardian.name || '',
              relation: (response.primaryGuardian.relation || 'GUARDIAN').toUpperCase(),
              mobile: response.primaryGuardian.phone,
              email: response.primaryGuardian.email,
            },
          ]
        : [],
      documents,
      history: [
        {
          id: 'history-1',
          category: 'ADMISSION',
          action: 'Admission Created',
          description: 'Student admission record created.',
          performedBy: 'System',
          performedAt: new Date().toISOString(),
        },
        {
          id: 'history-2',
          category: 'GUARDIAN',
          action: 'Guardian Linked',
          description: 'Primary guardian information linked.',
          performedBy: 'System',
          performedAt: new Date().toISOString(),
        },
        {
          id: 'history-3',
          category: 'DOCUMENT',
          action: 'Documents Uploaded',
          description: 'Student documents status loaded from the backend.',
          performedBy: 'System',
          performedAt: new Date().toISOString(),
        },
      ],
      createdAt: new Date().toISOString(),
    };
  }

  private normalizeGender(value?: string): StudentModel['gender'] {
    if (!value) {
      return 'OTHER';
    }
    const normalized = value.toString().trim().toUpperCase();
    if (normalized.startsWith('M')) return 'MALE';
    if (normalized.startsWith('F')) return 'FEMALE';
    return 'OTHER';
  }

  private buildDocumentList(documents: StudentDocumentsApi) {
    const config = [
      {
        key: 'birthCertificate',
        label: 'Birth Certificate',
        category: 'STUDENT' as const,
        owner: 'STUDENT' as const,
      },
      {
        key: 'aadhaarCard',
        label: 'Aadhaar',
        category: 'STUDENT' as const,
        owner: 'STUDENT' as const,
      },
      {
        key: 'guardianAadhaar',
        label: 'Guardian Aadhaar',
        category: 'GUARDIAN' as const,
        owner: 'GUARDIAN' as const,
      },
      {
        key: 'transferCertificate',
        label: 'Transfer Certificate',
        category: 'STUDENT' as const,
        owner: 'STUDENT' as const,
      },
    ];

    return config.map((item) => ({
      key: item.key,
      label: item.label,
      category: item.category,
      owner: item.owner,
      required: true,
      status: documents[item.key] ? ('UPLOADED' as const) : ('PENDING' as const),
      fileName: documents[item.key] || undefined,
      uploadedAt: undefined,
    }));
  }

  /* ================= API ================= */

  list(): Observable<StudentModel[]> {
    return this.store.asObservable();
  }

  getById(id: string): StudentModel {
    const s = this.store.value.find((x) => x.id === id);
    if (!s) throw new Error(`Student not found: ${id}`);
    return s;
  }

  create(student: StudentModel): Observable<StudentModel> {
    this.store.next([...this.store.value, student]);
    return of(student);
  }

  createFromAdmission(adm: AdmissionDraft): StudentModel {
    const student: StudentModel = {
      id: crypto.randomUUID?.() ?? 's-' + Date.now().toString(),
      admissionNo: adm.enrollment.admissionNumber ?? `ADM-${Date.now()}`,
      firstName: adm.student.firstName,
      lastName: adm.student.lastName,
      gender: adm.student.gender,
      dob: adm.student.dob,
      classId: adm.enrollment.classId,
      sectionId: adm.enrollment.sectionId,
      academicYear: adm.enrollment.academicYear,
      status: 'ACTIVE',
      createdAt: new Date().toISOString(),
    };

    this.store.next([...this.store.value, student]);
    return student;
  }

  update(id: string, patch: Partial<StudentModel>): StudentModel {
    const arr = this.store.value.map((s) => (s.id === id ? { ...s, ...patch } : s));
    this.store.next(arr);
    return arr.find((s) => s.id === id)!;
  }

  updateStatus(id: string, status: 'ACTIVE' | 'INACTIVE' | 'ALUMNI'): StudentModel {
    const updated = this.store.value.map((s) => (s.id === id ? { ...s, status } : s));

    this.store.next(updated);
    return updated.find((s) => s.id === id)!;
  }
}
