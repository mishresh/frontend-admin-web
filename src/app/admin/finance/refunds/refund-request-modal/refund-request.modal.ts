// src/app/admin/finance/refunds/refund-request-modal/refund-request.modal.ts

import { Component, Input, Output, EventEmitter } from '@angular/core';
import { RefundService } from '../../services/refund.service';
import { Payment } from '../../models/payment.model';
import { Refund } from '../../models/refund.model';

@Component({
  selector: 'app-refund-request-modal',
  templateUrl: './refund-request.modal.html',
  styleUrls: ['./refund-request.modal.scss'],
})
export class RefundRequestModal {
  @Input() payment!: Payment;
  @Input() requestedBy!: string;

  @Output() close = new EventEmitter<void>();
  @Output() submitted = new EventEmitter<void>();

  refundAmount = 0;
  reason = '';
  customReason = '';

  reasons = [
    'Duplicate payment',
    'Wrong fee charged',
    'Admission cancelled',
    'Concession approved',
    'Other',
  ];

  submitting = false;

  constructor(private refundService: RefundService) {}

  get finalReason(): string {
    return this.reason === 'Other' ? this.customReason : this.reason;
  }

  get maxRefund(): number {
    return this.payment.amount;
  }

  submit(): void {
    if (this.refundAmount <= 0) {
      alert('Refund amount must be greater than zero');
      return;
    }

    if (this.refundAmount > this.maxRefund) {
      alert('Refund amount cannot exceed paid amount');
      return;
    }

    if (!this.finalReason.trim()) {
      alert('Refund reason is mandatory');
      return;
    }

    const refund: Refund = {
      id: `RFD-${Date.now()}`,
      paymentId: this.payment.id,
      receiptNo: this.payment.receiptNo,
      invoiceNo: this.payment.invoiceNo || '—',

      studentId: this.payment.studentId,
      studentName: this.payment.studentName,
      className: this.payment.className,
      sectionName: this.payment.sectionName,
      guardianName: this.payment.guardianName,

      amount: this.refundAmount,
      reason: this.finalReason,

      status: 'REQUESTED',

      requestedBy: this.requestedBy,
      requestedAt: new Date().toISOString(),
    };

    this.submitting = true;

    this.refundService.create(refund).subscribe(() => {
      alert('Refund request submitted for approval');
      this.submitting = false;
      this.submitted.emit();
      this.close.emit();
    });
  }
}
