import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { PayrollEntry } from '../../../models/payroll-entry.model';

@Component({
  selector: 'vl-adjust-salary-modal',
  standalone: true,
  imports: [CommonModule, FormsModule], // ✅ REQUIRED FOR ngModel
  templateUrl: './adjust-salary-modal.component.html',
  styleUrls: ['./adjust-salary-modal.component.scss'],
})
export class AdjustSalaryModalComponent {
  @Input() entry!: PayrollEntry;
  @Output() save = new EventEmitter<PayrollEntry>();
  @Output() close = new EventEmitter<void>();

  bonus = 0;
  deduction = 0;

  apply(): void {
    if (!this.entry) return;

    const bonusAmount = Math.max(0, this.bonus);
    const deductionAmount = Math.max(0, this.deduction);

    /* ================= APPLY BONUS ================= */
    const bonusAllowance =
      bonusAmount > 0
        ? [
            ...this.entry.earnings.allowances,
            {
              code: 'BONUS',
              label: 'One-time Bonus',
              amount: bonusAmount,
              taxable: true,
            },
          ]
        : this.entry.earnings.allowances;

    /* ================= APPLY DEDUCTION ================= */
    const otherDeductions =
      deductionAmount > 0
        ? [
            ...this.entry.deductions.other,
            {
              code: 'ADJUSTMENT',
              label: 'Manual Deduction',
              amount: deductionAmount,
            },
          ]
        : this.entry.deductions.other;

    const totalAllowanceAmount = bonusAllowance.reduce((s, a) => s + a.amount, 0);
    const totalStatutory = this.entry.deductions.statutory.reduce((s, d) => s + d.amount, 0);
    const totalOther = otherDeductions.reduce((s, d) => s + d.amount, 0);

    const totalDeductions = totalStatutory + totalOther + this.entry.deductions.lop;

    const gross = this.entry.earnings.basic + this.entry.earnings.hra + totalAllowanceAmount;

    const netPay = gross - totalDeductions;

    const updated: PayrollEntry = {
      ...this.entry,
      earnings: {
        ...this.entry.earnings,
        allowances: bonusAllowance,
        gross,
      },
      deductions: {
        ...this.entry.deductions,
        other: otherDeductions,
        total: totalDeductions,
      },
      netPay,
    };

    this.save.emit(updated);
  }
}
