import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Payment } from '../models/payment.model';

@Injectable({ providedIn: 'root' })
export class PaymentService {
  private payments: Payment[] = [
    {
      id: 'PAY-001',
      receiptNo: 'RCPT-20240610-001',

      // ✅ LINK TO FEE DEMAND
      feeDemandId: 'fd-001',

      studentId: 'ADM001',
      studentName: 'Aarav Sharma',
      className: '5',
      sectionName: 'A',

      guardianName: 'Rohit Sharma',
      guardianMobile: '9876543210',

      amount: 12000,
      mode: 'UPI',
      referenceNo: 'UPI982344',
      collectedBy: 'Cashier A',
      status: 'SUCCESS',
      paymentDate: '2024-06-10T10:30:00Z',
    },
    {
      id: 'PAY-002',
      receiptNo: 'RCPT-20240608-002',

      feeDemandId: 'fd-002',

      studentId: 'ADM002',
      studentName: 'Isha Verma',
      className: '6',
      sectionName: 'B',

      guardianName: 'Amit Verma',
      guardianMobile: '9898989898',

      amount: 19500,
      mode: 'CASH',
      collectedBy: 'Cashier B',
      status: 'SUCCESS',
      paymentDate: '2024-06-08T11:00:00Z',
    },
    {
      id: 'PAY-003',
      receiptNo: 'RCPT-20240612-003',

      // 🔥 THIS IS THE ONE YOU WERE TESTING
      feeDemandId: 'fd-003',

      studentId: 'ADM003',
      studentName: 'Kabir Singh',
      className: '7',
      sectionName: 'A',

      guardianName: 'Rajesh Singh',
      guardianMobile: '9811122233',

      amount: 5000,
      mode: 'CHEQUE',
      referenceNo: 'CHQ889911',
      collectedBy: 'Cashier A',
      status: 'PENDING',
      paymentDate: '2024-06-12T09:15:00Z',
    },
    {
      id: 'PAY-004',
      receiptNo: 'RCPT-20240613-004',
      feeDemandId: 'fd-004',

      studentId: 'ADM004',
      studentName: 'Anaya Gupta',
      className: '5',
      sectionName: 'C',

      guardianName: 'Suresh Gupta',
      guardianMobile: '9822334455',

      amount: 10800,
      mode: 'CARD',
      collectedBy: 'Cashier C',
      status: 'SUCCESS',
      paymentDate: '2024-06-13T14:20:00Z',
    },
    {
      id: 'PAY-005',
      receiptNo: 'RCPT-20240614-005',
      feeDemandId: 'fd-003',

      studentId: 'ADM003',
      studentName: 'Kabir Singh',
      className: '7',
      sectionName: 'A',

      guardianName: 'Rajesh Singh',
      guardianMobile: '9811122233',

      amount: 3000,
      mode: 'NET_BANKING',
      referenceNo: 'NBK123991',
      collectedBy: 'Cashier A',
      status: 'FAILED',
      paymentDate: '2024-06-14T16:45:00Z',
    },
  ];

  /* ================= LIST ================= */

  list(): Observable<Payment[]> {
    return of(this.payments);
  }

  /* ================= GET BY ID ================= */

  getById(id: string): Observable<Payment | undefined> {
    return of(this.payments.find((p) => p.id === id));
  }
}
