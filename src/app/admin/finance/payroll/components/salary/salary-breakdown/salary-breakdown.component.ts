import { Component, Input, OnChanges } from '@angular/core';
import { CommonModule } from '@angular/common';

/**
 * SalaryBreakdownComponent
 * ------------------------
 * Industry-grade, read-only salary breakdown UI
 *
 * Used in:
 * - Payroll Run (row expansion)
 * - Payslip Detail page
 * - Payslip preview / PDF
 */

export interface SalaryEarnings {
  basic: number;
  hra: number;
  allowances: number;
}

export interface SalaryDeductions {
  pf?: number;
  esi?: number;
  tds?: number;
  other?: number;
}

@Component({
  selector: 'app-salary-breakdown',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './salary-breakdown.component.html',
  styleUrls: ['./salary-breakdown.component.scss'],
})
export class SalaryBreakdownComponent implements OnChanges {
  /* ================= INPUTS ================= */

  @Input({ required: true }) earnings!: SalaryEarnings;
  @Input({ required: true }) deductions!: SalaryDeductions;

  /* Optional (future-ready) */
  @Input() workingDays?: number;
  @Input() lopDays?: number;

  /* ================= CALCULATED ================= */

  gross = 0;
  totalDeductions = 0;
  netPay = 0;

  ngOnChanges(): void {
    this.calculate();
  }

  private calculate(): void {
    const basic = this.earnings?.basic ?? 0;
    const hra = this.earnings?.hra ?? 0;
    const allowances = this.earnings?.allowances ?? 0;

    this.gross = basic + hra + allowances;

    this.totalDeductions =
      (this.deductions?.pf ?? 0) +
      (this.deductions?.esi ?? 0) +
      (this.deductions?.tds ?? 0) +
      (this.deductions?.other ?? 0);

    this.netPay = this.gross - this.totalDeductions;
  }

  format(amount: number): string {
    return amount.toLocaleString('en-IN');
  }
}
