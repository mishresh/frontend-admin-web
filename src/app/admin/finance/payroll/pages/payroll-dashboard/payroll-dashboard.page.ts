import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

import { PayrollService } from '../../services/payroll.service';
import { PayrollRun } from '../../models/payroll-run.model';
import { GeneratePayrollModalComponent } from '../../components/modals/generate-payroll-modal/generate-payroll-modal.component';

@Component({
  selector: 'app-payroll-dashboard-page',
  standalone: true,
  imports: [
    CommonModule, // ✅ REQUIRED for *ngIf, *ngFor
    GeneratePayrollModalComponent, // ✅ Modal component
  ],
  templateUrl: './payroll-dashboard.page.html',
  styleUrls: ['./payroll-dashboard.page.scss'],
})
export class PayrollDashboardPage implements OnInit {
  /* ================= UI STATE ================= */
  showGenerateModal = false;

  /* ================= DATA ================= */
  runs: PayrollRun[] = [];
  latestRun?: PayrollRun;

  currentMonth = '';
  payrollStatus: 'DRAFT' | 'APPROVED' | 'PAID' | 'LOCKED' = 'DRAFT';

  constructor(
    private payrollService: PayrollService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.loadRuns();
  }

  private loadRuns(): void {
    this.payrollService.list().subscribe((runs) => {
      this.runs = runs;
      this.latestRun = runs[0];

      if (this.latestRun) {
        this.currentMonth = this.latestRun.month;
        this.payrollStatus = this.latestRun.status;
      }
    });
  }

  /* ================= ACTIONS ================= */

  openGenerate(): void {
    this.showGenerateModal = true;
  }

  closeGenerate(): void {
    this.showGenerateModal = false;
  }

  generatePayroll(event: { month: string; workingDays: number; previewOnly: boolean }): void {
    this.showGenerateModal = false;

    this.payrollService.generate(event.month).subscribe((run) => {
      this.loadRuns();
      this.router.navigate(['/finance/payroll/run', run.id]);
    });
  }

  openRun(run: PayrollRun): void {
    this.router.navigate(['/finance/payroll/run', run.id]);
  }

  format(n: number): string {
    return n.toLocaleString('en-IN');
  }

  totalNet(run: PayrollRun): number {
    return run.entries.reduce((s, e) => s + e.netPay, 0);
  }
}
