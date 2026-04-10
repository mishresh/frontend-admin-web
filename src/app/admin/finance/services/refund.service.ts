// src/app/admin/finance/refunds/services/refund.service.ts

import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Refund } from '../models/refund.model';

@Injectable({ providedIn: 'root' })
export class RefundService {
  private refunds: Refund[] = [
    {
      id: 'RFD-001',
      paymentId: 'PAY-001',
      receiptNo: 'RCPT-20240610-001',
      invoiceNo: 'INV-001',

      studentId: 'ADM001',
      studentName: 'Aarav Sharma',
      className: '5',
      sectionName: 'A',
      guardianName: 'Rohit Sharma',

      amount: 1500,
      reason: 'Duplicate payment',

      status: 'REQUESTED',

      requestedBy: 'Cashier A',
      requestedAt: '2024-06-20T10:30:00Z',
    },
    {
      id: 'RFD-002',
      paymentId: 'PAY-002',
      receiptNo: 'RCPT-20240608-002',
      invoiceNo: 'INV-002',

      studentId: 'ADM002',
      studentName: 'Isha Verma',
      className: '6',
      sectionName: 'B',
      guardianName: 'Amit Verma',

      amount: 500,
      reason: 'Fee concession',

      status: 'PROCESSED',

      requestedBy: 'Cashier B',
      requestedAt: '2024-06-18T09:10:00Z',
      approvedBy: 'Finance Manager',
      approvalNote: 'Approved as per policy',
      approvedAt: '2024-06-18T15:00:00Z',
      processedAt: '2024-06-19T11:20:00Z',
    },
  ];

  /* ================= CREATE ================= */

  create(refund: Refund): Observable<Refund> {
    this.refunds = [refund, ...this.refunds];
    return of(refund);
  }

  /* ================= LIST ================= */

  list(): Observable<Refund[]> {
    return of(this.refunds);
  }

  /* ================= GET ================= */

  getById(id: string): Observable<Refund | undefined> {
    return of(this.refunds.find((r) => r.id === id));
  }

  /* ================= UPDATE ================= */

  update(id: string, data: Refund): Observable<Refund> {
    const idx = this.refunds.findIndex((r) => r.id === id);
    if (idx !== -1) {
      this.refunds[idx] = data;
    }
    return of(data);
  }
}
