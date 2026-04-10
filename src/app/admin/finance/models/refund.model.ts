/**
 * Refund UI Contract (FINAL)
 * -------------------------
 * Refunds are receipt-linked, auditable, approval-driven.
 */

export interface Refund {
  id: string;

  /** Links */
  paymentId: string;
  receiptNo: string;
  invoiceNo: string;

  /** Student context */
  studentId: string;
  studentName: string;
  className: string;
  sectionName: string;
  guardianName: string;

  /** Financials */
  amount: number;
  reason: string;

  /** Lifecycle */
  status: RefundStatus;

  /** Audit */
  requestedBy: string;
  requestedAt: string;

  approvedBy?: string;
  approvalNote?: string;
  approvedAt?: string;

  processedAt?: string;
}

/**
 * Refund lifecycle
 */
export type RefundStatus = 'REQUESTED' | 'APPROVED' | 'REJECTED' | 'PROCESSED';
