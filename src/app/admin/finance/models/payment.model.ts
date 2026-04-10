/**
 * Payment UI Contract (FINAL)
 * ---------------------------
 * Represents a completed or attempted payment transaction.
 * Read-only from UI perspective.
 */

export interface Payment {
  id: string;

  /** 🔗 Links payment to Fee Demand */
  feeDemandId?: string;
  
  receiptNo: string; // ✅ REQUIRED (audit)
  invoiceId?: string;
  invoiceNo?: string;

  studentId: string;
  studentName: string;
  className: string; // ✅ NEW (class-level filter)
  sectionName: string;

  guardianName: string; // ✅ REQUIRED
  guardianMobile?: string;

  amount: number;
  mode: PaymentMode;

  referenceNo?: string;
  collectedBy?: string;

  status: 'SUCCESS' | 'FAILED' | 'PENDING';

  paymentDate: string;
}

export type PaymentMode = 'CASH' | 'UPI' | 'CARD' | 'NET_BANKING' | 'CHEQUE';
