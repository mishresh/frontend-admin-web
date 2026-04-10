import { Injectable } from '@angular/core';
import { Observable, of, throwError } from 'rxjs';
import { FeeStructure } from '../models/fee-structure.model';

@Injectable({ providedIn: 'root' })
export class FeeService {
  private feeStructures: FeeStructure[] = [
    {
      id: 'FS-1',
      name: 'Class 1 Annual Fees',
      academicYear: '2024-25',
      structureType: 'ANNUAL',
      effectiveFrom: '2024-04-01',
      applicableClasses: ['1'],
      components: [
        {
          id: 'c1',
          code: 'ADM',
          name: 'Admission Fee',
          amount: 5000,
          mandatory: true,
          chargeType: 'ONE_TIME',
        },
        {
          id: 'c2',
          code: 'TUI',
          name: 'Tuition Fee',
          amount: 18000,
          mandatory: true,
          chargeType: 'RECURRING',
        },
        {
          id: 'c3',
          code: 'EXM',
          name: 'Exam Fee',
          amount: 1500,
          mandatory: true,
          chargeType: 'RECURRING',
        },
      ],
      installments: [
        {
          id: 'i1',
          label: 'Term 1',
          dueDate: '2024-06-15',
          amount: 9750,
        },
        {
          id: 'i2',
          label: 'Term 2',
          dueDate: '2024-10-15',
          amount: 9750,
        },
      ],
      lateFeeRule: {
        graceDays: 10,
        penaltyType: 'FIXED',
        penaltyValue: 100,
      },
      concessions: {
        siblingDiscount: 10,
        staffChildDiscount: 20,
      },
      internalNotes: 'Approved by management on 15 March',
      status: 'ACTIVE',
      usedForDemand: true,
      createdAt: new Date().toISOString(),
    },
  ];

  /* ================= LIST ================= */

  list(): Observable<FeeStructure[]> {
    return of(this.feeStructures);
  }

  getById(id: string): Observable<FeeStructure | undefined> {
    return of(this.feeStructures.find((f) => f.id === id));
  }

  /* ================= CREATE ================= */

  create(fs: FeeStructure): Observable<FeeStructure> {
    this.feeStructures.unshift(fs);
    return of(fs);
  }

  /* ================= UPDATE (AUDIT SAFE) ================= */

  update(id: string, fs: FeeStructure): Observable<FeeStructure> {
    const idx = this.feeStructures.findIndex((f) => f.id === id);

    if (idx === -1) {
      return throwError(() => new Error('Fee structure not found'));
    }

    const existing = this.feeStructures[idx];

    // 🔒 HARD AUDIT LOCK
    if (existing.status === 'ACTIVE' || existing.status === 'ARCHIVED') {
      return throwError(() => new Error('ACTIVE / ARCHIVED fee structures cannot be edited'));
    }

    this.feeStructures[idx] = {
      ...fs,
      updatedAt: new Date().toISOString(),
    };

    return of(this.feeStructures[idx]);
  }

  /* ================= CLONE (INDUSTRY RULE) ================= */

  clone(fs: FeeStructure): Observable<FeeStructure> {
    const cloned: FeeStructure = {
      ...fs,
      id: 'FS-' + Date.now(),
      name: fs.name + ' (Copy)',
      status: 'DRAFT',
      usedForDemand: false,
      effectiveFrom: '',
      createdAt: new Date().toISOString(),
      updatedAt: undefined,
    };

    this.feeStructures.unshift(cloned);
    return of(cloned);
  }

  /* ================= ARCHIVE ================= */

  archive(fs: FeeStructure): Observable<FeeStructure> {
    return this.update(fs.id, {
      ...fs,
      status: 'ARCHIVED',
    });
  }
}
