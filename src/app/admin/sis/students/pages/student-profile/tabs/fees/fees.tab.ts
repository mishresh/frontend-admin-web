// src/app/admin/sis/students/pages/student-profile/tabs/fees/fees.tab.ts
import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StudentModel, StudentFeesInfo } from '../../../../../models/student.model';

@Component({
  standalone: true,
  selector: 'fees-tab',
  imports: [CommonModule],
  templateUrl: './fees.tab.html',
  styleUrls: ['./fees.tab.scss'],
})
export class FeesTab {
  @Input() student!: StudentModel;

  get fees(): StudentFeesInfo | undefined {
    return this.student?.fees;
  }

  /* ---------- Safe helpers ---------- */

  getFeeGuardianName(): string {
    return this.fees?.feeResponsibleGuardian?.name ?? '-';
  }

  getFeeGuardianMobile(): string | null {
    return this.fees?.feeResponsibleGuardian?.mobile ?? null;
  }

  /* ---------- Formatters ---------- */

  formatAmount(value?: number): string {
    if (value === undefined || value === null) return '-';
    return '₹' + value.toLocaleString('en-IN');
  }

  getConcessionValue(): string {
    if (!this.fees || !this.fees.concessionValue) return '-';

    return this.fees.concessionMode === 'PERCENT'
      ? `${this.fees.concessionValue}%`
      : this.formatAmount(this.fees.concessionValue);
  }

  getLastPaymentDate(): string {
    if (!this.fees?.lastPaymentDate) return '-';

    return new Date(this.fees.lastPaymentDate).toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  }
}
