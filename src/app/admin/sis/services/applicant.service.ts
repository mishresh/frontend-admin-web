// src/app/admin/sis/applicants/services/applicant.service.ts

import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { ApplicantModel, ApplicantStatus } from '../models/applicant.model';

@Injectable({ providedIn: 'root' })
export class ApplicantService {
  private store$ = new BehaviorSubject<ApplicantModel[]>([
    {
      id: 'a1',
      applicantNo: 'APP-001',
      studentName: 'Aarav Sharma',
      dob: '2018-03-12',
      gender: 'MALE',
      appliedClass: 'Nursery',
      academicYear: '2025-26',
      guardianName: 'Rohit Sharma',
      mobile: '9876543210',
      admissionType: 'NEW',
      admissionDate: '2026-01-12',
      documents: [
        { type: 'Birth Certificate', required: true, uploaded: true, status: 'VERIFIED' },
        { type: 'Student Photo', required: true, uploaded: true, status: 'VERIFIED' },
      ],
      status: 'VERIFIED',
      createdAt: '2026-01-12T10:30:00Z',
    },

    {
      id: 'a2',
      applicantNo: 'APP-002',
      studentName: 'Ananya Verma',
      dob: '2017-11-02',
      gender: 'FEMALE',
      appliedClass: 'LKG',
      academicYear: '2025-26',
      guardianName: 'Amit Verma',
      mobile: '9123456789',
      admissionType: 'NEW',
      admissionDate: '2026-01-13',
      documents: [
        { type: 'Birth Certificate', required: true, uploaded: true, status: 'VERIFIED' },
        { type: 'Student Photo', required: true, uploaded: false, status: 'MISSING' },
      ],
      status: 'SUBMITTED',
      createdAt: '2026-01-13T09:15:00Z',
    },

    {
      id: 'a3',
      applicantNo: 'APP-003',
      studentName: 'Vihaan Patel',
      dob: '2016-06-20',
      gender: 'MALE',
      appliedClass: 'UKG',
      academicYear: '2025-26',
      guardianName: 'Neha Patel',
      mobile: '9988776655',
      admissionType: 'NEW',
      admissionDate: '2026-01-14',
      documents: [
        { type: 'Birth Certificate', required: true, uploaded: true, status: 'VERIFIED' },
        { type: 'Student Photo', required: true, uploaded: true, status: 'VERIFIED' },
      ],
      status: 'APPROVED',
      createdAt: '2026-01-14T11:00:00Z',
    },

    {
      id: 'a4',
      applicantNo: 'APP-004',
      studentName: 'Ishita Singh',
      dob: '2015-08-18',
      gender: 'FEMALE',
      appliedClass: '1',
      academicYear: '2025-26',
      guardianName: 'Rajesh Singh',
      mobile: '9012345678',
      admissionType: 'NEW',
      admissionDate: '2026-01-15',
      documents: [
        { type: 'Birth Certificate', required: true, uploaded: false, status: 'MISSING' },
        { type: 'Student Photo', required: true, uploaded: false, status: 'MISSING' },
      ],
      status: 'DRAFT',
      createdAt: '2026-01-15T08:40:00Z',
    },

    {
      id: 'a5',
      applicantNo: 'APP-005',
      studentName: 'Arjun Mehta',
      dob: '2014-12-05',
      gender: 'MALE',
      appliedClass: '2',
      academicYear: '2025-26',
      guardianName: 'Pooja Mehta',
      mobile: '9090909090',
      admissionType: 'NEW',
      admissionDate: '2026-01-15',
      documents: [
        { type: 'Birth Certificate', required: true, uploaded: true, status: 'PENDING' },
        { type: 'Student Photo', required: true, uploaded: true, status: 'VERIFIED' },
      ],
      status: 'VERIFIED',
      createdAt: '2026-01-15T10:20:00Z',
    },

    {
      id: 'a6',
      applicantNo: 'APP-006',
      studentName: 'Riya Gupta',
      dob: '2013-09-10',
      gender: 'FEMALE',
      appliedClass: '3',
      academicYear: '2025-26',
      guardianName: 'Suresh Gupta',
      mobile: '9345678123',
      admissionType: 'NEW',
      admissionDate: '2026-01-16',
      documents: [
        { type: 'Birth Certificate', required: true, uploaded: true, status: 'VERIFIED' },
        { type: 'Student Photo', required: true, uploaded: true, status: 'VERIFIED' },
      ],
      status: 'APPROVED',
      createdAt: '2026-01-16T09:50:00Z',
    },

    {
      id: 'a7',
      applicantNo: 'APP-007',
      studentName: 'Kabir Khan',
      dob: '2012-01-28',
      gender: 'MALE',
      appliedClass: '4',
      academicYear: '2025-26',
      guardianName: 'Imran Khan',
      mobile: '9887766554',
      admissionType: 'NEW',
      admissionDate: '2026-01-16',
      documents: [
        { type: 'Birth Certificate', required: true, uploaded: true, status: 'REJECTED' },
        { type: 'Student Photo', required: true, uploaded: true, status: 'VERIFIED' },
      ],
      status: 'REJECTED',
      createdAt: '2026-01-16T11:10:00Z',
    },

    {
      id: 'a8',
      applicantNo: 'APP-008',
      studentName: 'Sneha Joshi',
      dob: '2011-05-17',
      gender: 'FEMALE',
      appliedClass: '5',
      academicYear: '2025-26',
      guardianName: 'Mahesh Joshi',
      mobile: '9765432109',
      admissionType: 'NEW',
      admissionDate: '2026-01-17',
      documents: [
        { type: 'Birth Certificate', required: true, uploaded: true, status: 'VERIFIED' },
        { type: 'Student Photo', required: true, uploaded: false, status: 'MISSING' },
      ],
      status: 'SUBMITTED',
      createdAt: '2026-01-17T09:00:00Z',
    },

    {
      id: 'a9',
      applicantNo: 'APP-009',
      studentName: 'Yash Malhotra',
      dob: '2017-02-14',
      gender: 'MALE',
      appliedClass: 'LKG',
      academicYear: '2025-26',
      guardianName: 'Nitin Malhotra',
      mobile: '9998887776',
      admissionType: 'NEW',
      admissionDate: '2026-01-17',
      documents: [
        { type: 'Birth Certificate', required: true, uploaded: true, status: 'VERIFIED' },
        { type: 'Student Photo', required: true, uploaded: true, status: 'VERIFIED' },
      ],
      status: 'VERIFIED',
      createdAt: '2026-01-17T10:10:00Z',
    },

    {
      id: 'a10',
      applicantNo: 'APP-010',
      studentName: 'Meera Nair',
      dob: '2016-10-01',
      gender: 'FEMALE',
      appliedClass: 'UKG',
      academicYear: '2025-26',
      guardianName: 'Anil Nair',
      mobile: '9812345670',
      admissionType: 'NEW',
      admissionDate: '2026-01-17',
      documents: [
        { type: 'Birth Certificate', required: true, uploaded: true, status: 'VERIFIED' },
        { type: 'Student Photo', required: true, uploaded: true, status: 'VERIFIED' },
      ],
      status: 'APPROVED',
      createdAt: '2026-01-17T11:25:00Z',
    },
  ]);

  // ✅ REQUIRED BY APPLICANTS LIST PAGE
  list(): Observable<ApplicantModel[]> {
    return this.store$.asObservable();
  }

  getById(id: string): Observable<ApplicantModel | undefined> {
    return of(this.store$.value.find((a) => a.id === id));
  }

  updateStatus(id: string, status: ApplicantStatus, remarks: string): Observable<boolean> {
    const updated = this.store$.value.map((a) => (a.id === id ? { ...a, status } : a));
    this.store$.next(updated);

    // remarks would go to audit_logs table in real backend
    return of(true);
  }
}
