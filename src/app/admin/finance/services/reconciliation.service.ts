import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import {
  BankTransaction,
  ReconciliationMatch,
  ReconciliationSession,
} from '../models/reconciliation.model';

@Injectable({ providedIn: 'root' })
export class ReconciliationService {
  /* =====================================================
   * MOCK SESSIONS (Bank statement uploads)
   * ===================================================== */
  private sessions: ReconciliationSession[] = [
    {
      id: 'RS-001',
      bankName: 'HDFC Bank',
      statementPeriod: 'June 2024',
      uploadedBy: 'Finance Manager',
      uploadedAt: '2024-06-15T09:30:00Z',
    },
  ];

  /* =====================================================
   * BANK TRANSACTIONS (Imported per session)
   * ===================================================== */
  private bankTransactions: BankTransaction[] = [
    {
      id: 'BT-001',
      sessionId: 'RS-001',
      transactionDate: '2024-06-10',
      narration: 'UPI/AARAV/INV-001',
      amount: 12000,
      referenceNo: 'UPI982344',
      bankName: 'HDFC Bank',
      matched: false,
      importedAt: '2024-06-15T09:31:00Z',
    },
    {
      id: 'BT-002',
      sessionId: 'RS-001',
      transactionDate: '2024-06-12',
      narration: 'CHEQUE DEPOSIT',
      amount: 5000,
      referenceNo: 'CHQ889911',
      bankName: 'HDFC Bank',
      matched: false,
      importedAt: '2024-06-15T09:31:00Z',
    },
  ];

  /* =====================================================
   * MATCH RECORDS (Audit trail)
   * ===================================================== */
  private matches: ReconciliationMatch[] = [];

  /* =====================================================
   * SESSION APIs
   * ===================================================== */

  listSessions(): Observable<ReconciliationSession[]> {
    return of(this.sessions);
  }

  createSession(session: ReconciliationSession): Observable<ReconciliationSession> {
    this.sessions.unshift(session);
    return of(session);
  }

  /* =====================================================
   * TRANSACTION APIs
   * ===================================================== */

  listTransactions(sessionId: string): Observable<BankTransaction[]> {
    return of(this.bankTransactions.filter((t) => t.sessionId === sessionId));
  }

  importTransactions(sessionId: string, txns: BankTransaction[]): Observable<BankTransaction[]> {
    const enriched = txns.map((t) => ({
      ...t,
      sessionId,
      matched: false,
      importedAt: new Date().toISOString(),
    }));

    this.bankTransactions.push(...enriched);
    return of(enriched);
  }

  /* =====================================================
   * MATCHING APIs
   * ===================================================== */

  createMatch(match: ReconciliationMatch): Observable<ReconciliationMatch> {
    this.matches.push(match);

    const txn = this.bankTransactions.find((t) => t.id === match.bankTransactionId);
    if (txn) {
      txn.matched = true;
    }

    return of(match);
  }

  listMatches(): Observable<ReconciliationMatch[]> {
    return of(this.matches);
  }

  /* =====================================================
   * EXCEPTION HANDLING
   * ===================================================== */

  markException(txnId: string, reason: string): Observable<BankTransaction | undefined> {
    const txn = this.bankTransactions.find((t) => t.id === txnId);
    if (txn) {
      txn.matched = false;
      txn.exceptionReason = reason;
    }
    return of(txn);
  }

  /* =====================================================
   * REPORTING HELPERS (future-ready)
   * ===================================================== */

  getUnmatchedCount(sessionId: string): Observable<number> {
    return of(
      this.bankTransactions.filter(
        (t) => t.sessionId === sessionId && !t.matched && !t.exceptionReason,
      ).length,
    );
  }

  getExceptionCount(sessionId: string): Observable<number> {
    return of(
      this.bankTransactions.filter((t) => t.sessionId === sessionId && !!t.exceptionReason).length,
    );
  }
}
