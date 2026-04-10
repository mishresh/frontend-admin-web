import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { StaffModel, ClassAssignment } from '../models/staff.model';

@Injectable({ providedIn: 'root' })
export class StaffService {
  /* =========================================================
   * INTERNAL STORE (UI-ONLY, MOCK)
   * ========================================================= */
  private readonly store$ = new BehaviorSubject<StaffModel[]>(this.seed());

  /* =========================================================
   * READ
   * ========================================================= */

  list(): Observable<StaffModel[]> {
    return this.store$.asObservable();
  }

  getById(id: string): Observable<StaffModel | undefined> {
    return of(this.store$.value.find((s) => s.id === id));
  }

  /* =========================================================
   * SEARCH
   * ========================================================= */

  search(query: string): Observable<StaffModel[]> {
    const q = query.trim().toLowerCase();
    if (!q) return this.list();

    return of(
      this.store$.value.filter((s) => {
        if (s.displayName.toLowerCase().includes(q)) return true;
        if (s.employeeId.toLowerCase().includes(q)) return true;
        if (s.primaryMobile?.includes(q)) return true;

        return (
          s.classAssignments?.some((c) => `${c.classId} ${c.section}`.toLowerCase().includes(q)) ??
          false
        );
      }),
    );
  }

  /* =========================================================
   * CREATE
   * ========================================================= */

  create(payload: Partial<StaffModel>): Observable<StaffModel> {
    const now = new Date().toISOString();

    const staff: StaffModel = {
      id: payload.id ?? `stf-${crypto.randomUUID().slice(0, 8)}`,
      employeeId: payload.employeeId ?? `EMP-${Math.floor(1000 + Math.random() * 9000)}`,

      firstName: payload.firstName ?? '',
      middleName: payload.middleName,
      lastName: payload.lastName,
      displayName:
        payload.displayName ?? `${payload.firstName ?? ''} ${payload.lastName ?? ''}`.trim(),

      gender: payload.gender,
      dateOfBirth: payload.dateOfBirth,
      photoUrl: payload.photoUrl ?? null,

      primaryMobile: payload.primaryMobile ?? '',
      alternateMobile: payload.alternateMobile,
      primaryEmail: payload.primaryEmail,
      alternateEmail: payload.alternateEmail,

      presentAddress: payload.presentAddress,
      permanentAddress: payload.permanentAddress,
      emergencyContact: payload.emergencyContact,

      aadhaarMasked: payload.aadhaarMasked,
      panMasked: payload.panMasked,

      role: payload.role ?? 'TEACHER',
      department: payload.department,
      designation: payload.designation,
      employmentType: payload.employmentType ?? 'PERMANENT',
      dateOfJoining: payload.dateOfJoining ?? now,
      status: payload.status ?? 'ACTIVE',

      teacherType: payload.teacherType,
      subjects: payload.subjects ?? [],
      classAssignments: payload.classAssignments ?? [],
      ctetQualified: payload.ctetQualified ?? false,
      totalTeachingExperienceYears: payload.totalTeachingExperienceYears,
      qualifications: payload.qualifications ?? [],

      bankName: payload.bankName,
      bankAccountMasked: payload.bankAccountMasked,
      ifscCode: payload.ifscCode,

      portalAccessEnabled: payload.portalAccessEnabled ?? false,
      loginMethod: payload.loginMethod,
      username: payload.username,

      documents: payload.documents ?? [],
      onboardingCompleted: payload.onboardingCompleted ?? false,

      createdAt: now,
      updatedAt: now,
      createdBy: payload.createdBy,

      /* legacy-safe */
      mobile: '',
      classes: [],
    };

    this.store$.next([staff, ...this.store$.value]);
    return of(staff);
  }

  /* =========================================================
   * UPDATE
   * ========================================================= */

  update(id: string, changes: Partial<StaffModel>): Observable<boolean> {
    this.store$.next(
      this.store$.value.map((s) =>
        s.id === id ? { ...s, ...changes, updatedAt: new Date().toISOString() } : s,
      ),
    );
    return of(true);
  }

  /* =========================================================
   * CLASS ASSIGNMENT
   * ========================================================= */

  assignClass(staffId: string, assignment: ClassAssignment): Observable<boolean> {
    this.store$.next(
      this.store$.value.map((s) =>
        s.id === staffId
          ? {
              ...s,
              classAssignments: [...(s.classAssignments ?? []), assignment],
              updatedAt: new Date().toISOString(),
            }
          : s,
      ),
    );
    return of(true);
  }

  /* =========================================================
   * SEED DATA (RICH & REALISTIC)
   * ========================================================= */

  private seed(): StaffModel[] {
    const now = new Date().toISOString();

    return [
      /* ================= TEACHERS ================= */

      {
        id: 't-101',
        employeeId: 'EMP-101',
        firstName: 'Poonam',
        lastName: 'Verma',
        displayName: 'Mrs. Poonam Verma',
        role: 'TEACHER',
        department: 'Foundation',
        teacherType: 'PRE_PRIMARY',
        subjects: ['Playway', 'Art'],
        totalTeachingExperienceYears: 8,
        ctetQualified: true,
        classAssignments: [
          {
            academicYear: '2023-24',
            classId: 'Nursery',
            section: 'A',
            role: 'CLASS_TEACHER',
          },
          {
            academicYear: '2024-25',
            classId: 'LKG',
            section: 'A',
            role: 'CLASS_TEACHER',
          },
        ],
        primaryMobile: '9876500001',
        primaryEmail: 'poonam.verma@school.com',
        portalAccessEnabled: true,
        loginMethod: 'OTP',
        status: 'ACTIVE',
        dateOfJoining: '2017-07-20',
        createdAt: now,
        mobile: '',
        classes: [],
      },

      {
        id: 't-108',
        employeeId: 'EMP-108',
        firstName: 'Rajesh',
        lastName: 'Yadav',
        displayName: 'Mr. Rajesh Yadav',
        role: 'TEACHER',
        department: 'Secondary',
        teacherType: 'PGT',
        subjects: ['Physics'],
        totalTeachingExperienceYears: 12,
        ctetQualified: true,
        classAssignments: [
          {
            academicYear: '2024-25',
            classId: '9',
            section: 'A',
            role: 'SUBJECT_TEACHER',
            subject: 'Physics',
          },
          {
            academicYear: '2024-25',
            classId: '10',
            section: 'B',
            role: 'SUBJECT_TEACHER',
            subject: 'Physics',
          },
        ],
        primaryMobile: '9876500010',
        primaryEmail: 'rajesh.yadav@school.com',
        portalAccessEnabled: true,
        loginMethod: 'PASSWORD',
        status: 'ACTIVE',
        dateOfJoining: '2013-01-10',
        createdAt: now,
        mobile: '',
        classes: [],
      },

      /* ================= MANAGEMENT ================= */

      {
        id: 'p-201',
        employeeId: 'EMP-201',
        firstName: 'Nandini',
        lastName: 'Iyer',
        displayName: 'Mrs. Nandini Iyer',
        role: 'PRINCIPAL',
        department: 'Leadership',
        designation: 'Principal',
        primaryMobile: '9876500013',
        primaryEmail: 'principal@school.com',
        portalAccessEnabled: true,
        loginMethod: 'OTP',
        status: 'ACTIVE',
        dateOfJoining: '2010-04-01',
        createdAt: now,
        mobile: '',
        classes: [],
      },

      {
        id: 'hr-401',
        employeeId: 'EMP-401',
        firstName: 'Priya',
        lastName: 'Kapoor',
        displayName: 'Ms. Priya Kapoor',
        role: 'HR',
        department: 'Human Resources',
        designation: 'HR Manager',
        primaryMobile: '9876500020',
        primaryEmail: 'hr@school.com',
        portalAccessEnabled: true,
        loginMethod: 'PASSWORD',
        status: 'ACTIVE',
        dateOfJoining: '2018-11-01',
        createdAt: now,
        mobile: '',
        classes: [],
      },

      {
        id: 'acc-501',
        employeeId: 'EMP-501',
        firstName: 'Suresh',
        lastName: 'Mehta',
        displayName: 'Mr. Suresh Mehta',
        role: 'ACCOUNTANT',
        department: 'Finance',
        designation: 'Accounts Officer',
        primaryMobile: '9876500031',
        primaryEmail: 'accounts@school.com',
        bankName: 'SBI',
        bankAccountMasked: 'XXXXXX4321',
        ifscCode: 'SBIN0001234',
        portalAccessEnabled: true,
        loginMethod: 'PASSWORD',
        status: 'ACTIVE',
        dateOfJoining: '2016-05-15',
        createdAt: now,
        mobile: '',
        classes: [],
      },
    ];
  }
}
