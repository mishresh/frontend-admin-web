/**
 * Reconciliation Session
 * ----------------------
 * One uploaded bank statement.
 */
export interface ReconciliationSession {
  id: string;
  bankName: string;
  statementPeriod: string; // e.g. "Jun 2024"
  uploadedBy: string;
  uploadedAt: string;
}

/**
 * Bank Transaction (FINAL)
 */
export interface BankTransaction {
  id: string;

  sessionId: string;

  transactionDate: string;
  narration: string;

  amount: number;
  referenceNo?: string;

  bankName: string;

  matched: boolean;
  exceptionReason?: string;

  importedAt: string;
}

/**
 * Match record (AUDIT SAFE)
 */
export interface ReconciliationMatch {
  bankTransactionId: string;
  paymentId: string;

  receiptNo: string;
  confidenceScore: number;

  matchedBy: string;
  matchedAt: string;
}
