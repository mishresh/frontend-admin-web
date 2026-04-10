import { Component, OnInit } from '@angular/core';
import { ReconciliationService } from '../../services/reconciliation.service';
import { PaymentService } from '../../services/payment.service';
import { BankTransaction, ReconciliationMatch } from '../../models/reconciliation.model';
import { Payment } from '../../models/payment.model';

interface MatchCandidate {
  payment: Payment;
  confidence: number;
}

@Component({
  selector: 'app-reconciliation-matcher-page',
  templateUrl: './reconciliation-matcher.page.html',
  styleUrls: ['./reconciliation-matcher.page.scss'],
})
export class ReconciliationMatcherPage implements OnInit {
  bankTxns: BankTransaction[] = [];
  payments: Payment[] = [];

  selectedTxn?: BankTransaction;
  suggestions: MatchCandidate[] = [];

  constructor(
    private reconciliationService: ReconciliationService,
    private paymentService: PaymentService,
  ) {}

  ngOnInit(): void {
    this.reconciliationService.listTransactions('RS-001').subscribe((txns) => {
      this.bankTxns = txns.filter((t) => !t.matched && !t.exceptionReason);
    });

    this.paymentService.list().subscribe((p) => {
      this.payments = p.filter((p) => p.status === 'SUCCESS');
    });
  }

  selectTransaction(txn: BankTransaction): void {
    this.selectedTxn = txn;
    this.generateSuggestions(txn);
  }

  private generateSuggestions(txn: BankTransaction): void {
    this.suggestions = this.payments
      .map((p) => {
        let score = 0;
        if (p.amount === txn.amount) score += 60;
        if (txn.referenceNo && p.referenceNo === txn.referenceNo) score += 40;
        return { payment: p, confidence: score };
      })
      .filter((s) => s.confidence >= 60)
      .sort((a, b) => b.confidence - a.confidence);
  }

  confirm(candidate: MatchCandidate): void {
    if (!this.selectedTxn) return;

    const ok = confirm(
      `Confirm reconciliation?\n\nBank Amount: ₹${this.selectedTxn.amount}\nReceipt: ${candidate.payment.receiptNo}\n\nThis action is irreversible.`,
    );
    if (!ok) return;

    const match: ReconciliationMatch = {
      bankTransactionId: this.selectedTxn.id,
      paymentId: candidate.payment.id,
      receiptNo: candidate.payment.receiptNo,
      confidenceScore: candidate.confidence,
      matchedBy: 'Finance Manager',
      matchedAt: new Date().toISOString(),
    };

    this.reconciliationService.createMatch(match).subscribe();
    this.selectedTxn.matched = true;

    this.bankTxns = this.bankTxns.filter((t) => t.id !== this.selectedTxn!.id);
    this.selectedTxn = undefined;
    this.suggestions = [];
  }

  markException(): void {
    if (!this.selectedTxn) return;

    const reason = prompt('Exception reason (mandatory)');
    if (!reason) return;

    this.reconciliationService.markException(this.selectedTxn.id, reason).subscribe();

    this.bankTxns = this.bankTxns.filter((t) => t.id !== this.selectedTxn!.id);
    this.selectedTxn = undefined;
    this.suggestions = [];
  }
}
