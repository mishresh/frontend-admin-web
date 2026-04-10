import { Component, EventEmitter, Input, Output, OnInit } from '@angular/core';
import { ClassFeeStatus } from '../../models/class-fee-status.model';

@Component({
  selector: 'vl-collect-fee-drawer',
  templateUrl: './collect-fee-drawer.component.html',
  styleUrls: ['./collect-fee-drawer.component.scss'],
})
export class CollectFeeDrawerComponent implements OnInit {
  @Input() student!: ClassFeeStatus;
  @Output() close = new EventEmitter<void>();

  amount = 0;
  mode: 'CASH' | 'UPI' | 'BANK' = 'CASH';
  step: 'FORM' | 'RECEIPT' = 'FORM';

  /** System-generated values (mocked for now) */
  receiptNo = '';
  printedAt = new Date();

  ngOnInit(): void {
    this.amount = this.student.pendingAmount;
  }

  submit(): void {
    if (this.amount <= 0 || this.amount > this.student.pendingAmount) {
      alert('Invalid amount');
      return;
    }

    /** Normally comes from backend */
    this.receiptNo = `RCPT-${Date.now()}`;
    this.printedAt = new Date();

    this.step = 'RECEIPT';
  }

  cancel(): void {
    this.close.emit();
  }

  handleReprint(event: { reason: string }): void {
    console.log('Reprint requested:', {
      receiptNo: this.receiptNo,
      reason: event.reason,
    });
    // Later → send to audit log API
  }
}
