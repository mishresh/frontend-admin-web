import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

import { PayrollService } from '../../services/payroll.service';
import { PayrollRun, PayrollRunStatus } from '../../models/payroll-run.model';
import { PayrollEntry } from '../../models/payroll-entry.model';

import { SalaryBreakdownComponent } from '../../components/salary/salary-breakdown/salary-breakdown.component';
import { AdjustSalaryModalComponent } from '../../components/modals/adjust-salary-modal/adjust-salary-modal.component';

@Component({
  selector: 'app-payroll-run-page',
  standalone: true,
  imports: [CommonModule, SalaryBreakdownComponent, AdjustSalaryModalComponent],
  templateUrl: './payroll-run.page.html',
  styleUrls: ['./payroll-run.page.scss'],
})
export class PayrollRunPage implements OnInit {
  run: PayrollRun | null = null;

  selectedEntry: PayrollEntry | null = null;
  adjustingEntry: PayrollEntry | null = null;

  totalStaff = 0;
  totalGross = 0;
  totalLopDeduction = 0;
  totalDeductions = 0;
  totalNet = 0;

  loading = true;

  constructor(
    private payrollService: PayrollService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.loadPayroll();
  }

  private loadPayroll(): void {
    this.payrollService.list().subscribe((runs) => {
      if (runs.length > 0) {
        this.run = runs[0];
        this.refreshTotals();
        this.loading = false;
      } else {
        const month = this.getCurrentMonth();
        this.payrollService.generate(month).subscribe((run) => {
          this.run = run;
          this.refreshTotals();
          this.loading = false;
        });
      }
    });
  }

  private getCurrentMonth(): string {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
  }

  /* ================= TOTALS ================= */

  private refreshTotals(): void {
    if (!this.run) return;

    const rows = this.run.entries;

    this.totalStaff = rows.length;
    this.totalGross = this.sum(rows, (r) => r.earnings.gross);
    this.totalLopDeduction = this.sum(rows, (r) => r.lopDeduction);
    this.totalDeductions = this.sum(rows, (r) => r.deductions.total);
    this.totalNet = this.sum(rows, (r) => r.netPay);
  }

  private sum(rows: PayrollEntry[], fn: (r: PayrollEntry) => number): number {
    return rows.reduce((s, r) => s + fn(r), 0);
  }

  /* ================= ACTIONS ================= */

  approve(): void {
    if (!this.run || this.run.status !== 'DRAFT') return;

    if (!confirm('Approve payroll? Attendance & LOP will be frozen.')) return;

    this.payrollService.approve(this.run).subscribe((updated) => {
      this.run = updated;
      this.refreshTotals();
    });
  }

  releasePayments(): void {
    if (!this.run || this.run.status !== 'APPROVED') return;

    if (!confirm('Release payments and generate payslips?')) return;

    this.payrollService.pay(this.run).subscribe((updated) => {
      this.run = updated;
      this.refreshTotals();
    });
  }

  viewPayslip(entry: PayrollEntry): void {
    if (!this.run) return;
    this.router.navigate(['/finance/payroll/payslip', this.run.id, entry.staffId]);
  }

  /* ================= MODALS ================= */

  openBreakdown(entry: PayrollEntry): void {
    this.selectedEntry = entry;
  }

  closeBreakdown(): void {
    this.selectedEntry = null;
  }

  openAdjust(entry: PayrollEntry): void {
    if (this.run?.status !== 'DRAFT') return;
    this.adjustingEntry = entry;
  }

  closeAdjust(): void {
    this.adjustingEntry = null;
  }

  /* ================= LIVE UPDATE ================= */

  onSalaryAdjusted(updated: PayrollEntry): void {
    if (!this.run) return;

    const idx = this.run.entries.findIndex((e) => e.staffId === updated.staffId);
    if (idx >= 0) {
      this.run.entries[idx] = { ...updated };
      this.refreshTotals();
    }

    this.closeAdjust();
  }

  /* ================= HELPERS ================= */

  earningsOf(r: PayrollEntry) {
    return {
      basic: r.earnings.basic,
      hra: r.earnings.hra,
      allowances: r.earnings.allowances.reduce((s, a) => s + a.amount, 0),
    };
  }

  deductionsOf(r: PayrollEntry) {
    const statutory = r.deductions.statutory ?? [];
    const find = (code: string) => statutory.find((d) => d.code === code)?.amount ?? 0;

    return {
      pf: find('PF'),
      esi: find('ESI'),
      tds: find('TDS'),
      other: r.deductions.other.reduce((s, d) => s + d.amount, 0),
    };
  }

  format(amount: number): string {
    return amount.toLocaleString('en-IN');
  }

  get status(): PayrollRunStatus | '' {
    return this.run?.status ?? '';
  }
}
