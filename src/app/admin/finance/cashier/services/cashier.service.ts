import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { ClassFeeStatus } from '../models/class-fee-status.model';

export interface CashierFilters {
  academicYear: string;
  className?: string;
  sectionName?: string;
  status?: 'PENDING' | 'PARTIAL' | 'PAID';
  studentQuery?: string;
  guardianQuery?: string;
}

@Injectable({ providedIn: 'root' })
export class CashierService {
  private store$ = new BehaviorSubject<ClassFeeStatus[]>(MOCK_DATA);

  getFilteredFees(filters: CashierFilters): Observable<ClassFeeStatus[]> {
    return this.store$.pipe(
      map((rows) =>
        rows.filter((r) => {
          /* =========================
           * CLASS FILTER
           * ========================= */
          if (
            filters.className &&
            filters.className !== 'ALL' &&
            r.className !== filters.className
          ) {
            return false;
          }

          /* =========================
           * SECTION FILTER
           * ========================= */
          if (
            filters.sectionName &&
            filters.sectionName !== 'ALL' &&
            r.sectionName !== filters.sectionName
          ) {
            return false;
          }

          /* =========================
           * STATUS FILTER
           * ========================= */
          if (filters.status && r.status !== filters.status) {
            return false;
          }

          /* =========================
           * STUDENT SEARCH
           * ========================= */
          if (filters.studentQuery) {
            const q = filters.studentQuery.toLowerCase();
            if (
              !r.studentName.toLowerCase().includes(q) &&
              !r.admissionNo.toLowerCase().includes(q)
            ) {
              return false;
            }
          }

          /* =========================
           * GUARDIAN SEARCH
           * ========================= */
          if (filters.guardianQuery) {
            const q = filters.guardianQuery.toLowerCase();
            if (!r.guardianName.toLowerCase().includes(q) && !r.guardianMobile.includes(q)) {
              return false;
            }
          }

          return true;
        }),
      ),
    );
  }
}

/* MOCK DATA */
const MOCK_DATA: ClassFeeStatus[] = [
  {
    studentId: 's1',
    studentName: 'Rahul Verma',
    admissionNo: 'A102',
    className: '5',
    sectionName: 'A',
    guardianName: 'Suresh Verma',
    guardianMobile: '9876543210',
    totalAmount: 2500,
    paidAmount: 1000,
    pendingAmount: 1500,
    status: 'PARTIAL',
  },
  {
    studentId: 's2',
    studentName: 'Neha Singh',
    admissionNo: 'A103',
    className: '5',
    sectionName: 'A',
    guardianName: 'Amit Singh',
    guardianMobile: '9898989898',
    totalAmount: 2500,
    paidAmount: 0,
    pendingAmount: 2500,
    status: 'PENDING',
  },
  {
    studentId: 's3',
    studentName: 'Aman Gupta',
    admissionNo: 'A104',
    className: '5',
    sectionName: 'A',
    guardianName: 'Rajesh Gupta',
    guardianMobile: '9811122233',
    totalAmount: 2500,
    paidAmount: 2500,
    pendingAmount: 0,
    status: 'PAID',
  },
];
