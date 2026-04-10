// src/app/admin/finance/fee-demand/services/fee-demand.service.ts

import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { FeeDemand } from '../models/fee-demand.model';

@Injectable({ providedIn: 'root' })
export class FeeDemandService {
  private demands: FeeDemand[] = [
    /* ================= CLASS 1 ================= */

    {
      id: 'FD-001',
      demandNo: 'FD-2024-0001',
      academicYear: '2024-25',
      feeStructureId: 'FS-CLASS-1',

      studentId: 'S-001',
      studentName: 'Aarav Sharma',
      admissionNo: 'ADM001',
      guardianName: 'Suresh Sharma',
      guardianMobile: '9876543210',

      className: '1',
      section: 'A',

      items: [
        { feeComponentCode: 'TUI', description: 'Tuition Fee', amount: 18000 },
        { feeComponentCode: 'EXM', description: 'Exam Fee', amount: 1500 },
        { feeComponentCode: 'TRN', description: 'Transport Fee', amount: 6000 },
      ],

      totalAmount: 25500,
      paidAmount: 12000,
      balanceAmount: 13500,

      issueDate: '2024-06-01',
      dueDate: '2024-07-15',

      status: 'PARTIALLY_PAID',

      createdBy: 'ADMIN',
      createdAt: '2024-06-01T09:30:00Z',
      reprintCount: 1,
    },

    {
      id: 'FD-002',
      demandNo: 'FD-2024-0002',
      academicYear: '2024-25',
      feeStructureId: 'FS-CLASS-1',

      studentId: 'S-002',
      studentName: 'Isha Verma',
      admissionNo: 'ADM002',
      guardianName: 'Rohit Verma',
      guardianMobile: '9898989898',

      className: '1',
      section: 'A',

      items: [
        { feeComponentCode: 'TUI', description: 'Tuition Fee', amount: 18000 },
        { feeComponentCode: 'EXM', description: 'Exam Fee', amount: 1500 },
      ],

      totalAmount: 19500,
      paidAmount: 19500,
      balanceAmount: 0,

      issueDate: '2024-06-01',
      dueDate: '2024-07-15',

      status: 'PAID',

      createdBy: 'ADMIN',
      createdAt: '2024-06-01T09:40:00Z',
      reprintCount: 0,
    },

    /* ================= CANCELLED (EDGE CASE) ================= */

    {
      id: 'FD-005',
      demandNo: 'FD-2024-0005',
      academicYear: '2024-25',
      feeStructureId: 'FS-CLASS-3',

      studentId: 'S-005',
      studentName: 'Riya Mehta',
      admissionNo: 'ADM005',
      guardianName: 'Amit Mehta',
      guardianMobile: '9555555555',

      className: '3',
      section: 'A',

      items: [{ feeComponentCode: 'TUI', description: 'Tuition Fee', amount: 22000 }],

      totalAmount: 22000,
      paidAmount: 0,
      balanceAmount: 22000,

      issueDate: '2024-06-08',

      status: 'CANCELLED',

      createdBy: 'ADMIN',
      createdAt: '2024-06-08T11:00:00Z',
      updatedAt: '2024-06-09T10:00:00Z',
      reprintCount: 0,
    },
  ];

  /* ================= LIST ================= */

  list(): Observable<FeeDemand[]> {
    return of(this.demands);
  }

  /* ================= GET BY ID ================= */

  getById(id: string): Observable<FeeDemand | undefined> {
    return of(this.demands.find((d) => d.id === id));
  }

  /* ================= BULK GENERATE ================= */

  bulkGenerate(payload: {
    academicYear: string;
    className: string;
    feeStructureId: string;
    students: Array<{
      studentId: string;
      studentName: string;
      admissionNo: string;
      guardianName: string;
      guardianMobile?: string;
      className: string;
      section?: string;
      amount: number;
    }>;
  }): Observable<FeeDemand[]> {
    const now = new Date().toISOString();

    const generated: FeeDemand[] = payload.students.map((s, idx) => ({
      id: `FD-${Date.now()}-${idx}`,
      demandNo: `FD-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`,

      academicYear: payload.academicYear,
      feeStructureId: payload.feeStructureId,

      studentId: s.studentId,
      studentName: s.studentName,
      admissionNo: s.admissionNo,
      guardianName: s.guardianName,
      guardianMobile: s.guardianMobile,

      className: s.className,
      section: s.section,

      items: [
        {
          feeComponentCode: 'TUI',
          description: 'Tuition Fee',
          amount: s.amount,
        },
      ],

      totalAmount: s.amount,
      paidAmount: 0,
      balanceAmount: s.amount,

      issueDate: now,
      status: 'ISSUED',

      createdBy: 'ADMIN',
      createdAt: now,
      reprintCount: 0,
    }));

    this.demands.unshift(...generated);
    return of(generated);
  }

  /* ================= SAFE UPDATE ================= */

  update(demand: FeeDemand): Observable<FeeDemand> {
    const idx = this.demands.findIndex((d) => d.id === demand.id);
    if (idx !== -1) {
      this.demands[idx] = {
        ...demand,
        updatedAt: new Date().toISOString(),
      };
    }
    return of(demand);
  }
}
