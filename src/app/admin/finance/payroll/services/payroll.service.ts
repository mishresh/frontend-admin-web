import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

import { PayrollRun } from '../models/payroll-run.model';
import { PayrollEntry } from '../models/payroll-entry.model';
import { StaffSalaryProfile } from '../models/staff-salary-profile.model';
import { PayScale } from '../models/pay-scale.model';

import { calculatePayrollEntry } from '../engines/payroll-calculation.engine';

@Injectable({ providedIn: 'root' })
export class PayrollService {
  /* ================= IN-MEMORY STORE ================= */

  private runs: PayrollRun[] = [];

  /* ================= MASTER DATA (MOCK) ================= */

  private payScales: PayScale[] = [
    {
      id: 'PS-TEACHER-SENIOR',
      name: 'Senior Teacher Scale',
      effectiveFrom: '2025-04-01',
      components: { basicPct: 60, hraPct: 25, allowancesPct: 15 },
      defaultGross: 44500,
    },
    {
      id: 'PS-ADMIN',
      name: 'Admin / Accounts Scale',
      effectiveFrom: '2025-04-01',
      components: { basicPct: 65, hraPct: 20, allowancesPct: 15 },
      defaultGross: 56000,
    },
  ];

  private staffProfiles: StaffSalaryProfile[] = [
    {
      staffId: 'STF-001',
      staffName: 'Ramesh Kumar',
      role: 'Senior Mathematics Teacher',
      payScaleId: 'PS-TEACHER-SENIOR',
      active: true,
    },
    {
      staffId: 'STF-002',
      staffName: 'Sunita Verma',
      role: 'Science Teacher',
      payScaleId: 'PS-TEACHER-SENIOR',
      active: true,
    },
    {
      staffId: 'STF-003',
      staffName: 'Amit Singh',
      role: 'Accounts Manager',
      payScaleId: 'PS-ADMIN',
      active: true,
    },
  ];

  /* ================= GENERATE PAYROLL ================= */

  generate(month: string): Observable<PayrollRun> {
    const workingDays = 26;

    const entries: PayrollEntry[] = this.staffProfiles
      .filter((s) => s.active)
      .map((profile) => {
        const attendance = this.mockAttendance(profile.staffId, workingDays);
        const payScale = this.payScales.find((p) => p.id === profile.payScaleId);

        return calculatePayrollEntry(profile, payScale, attendance, {
          workingDaysInMonth: workingDays,
          pfBasis: 'BASIC', // Indian school default
        });
      });

    const run: PayrollRun = {
      id: `PR-${month}`,
      month,
      generatedAt: new Date().toISOString(),
      generatedBy: 'HR Manager',
      status: 'DRAFT',
      entries,
    };

    this.runs.unshift(run);
    return of(run);
  }

  /* ================= APPROVE ================= */

  approve(run: PayrollRun): Observable<PayrollRun> {
    if (run.status !== 'DRAFT') return of(run);

    const updated: PayrollRun = {
      ...run,
      status: 'APPROVED',
      approvedAt: new Date().toISOString(),
      approvedBy: 'Finance Manager',
      entries: run.entries.map((e) => ({
        ...e,
        status: 'APPROVED',
      })),
    };

    this.replaceRun(updated);
    return of(updated);
  }

  /* ================= PAY ================= */

  pay(run: PayrollRun): Observable<PayrollRun> {
    if (run.status !== 'APPROVED') return of(run);

    const updated: PayrollRun = {
      ...run,
      status: 'PAID',
      paidAt: new Date().toISOString(),
      entries: run.entries.map((e) => ({
        ...e,
        status: 'PAID',
      })),
    };

    this.replaceRun(updated);
    return of(updated);
  }

  /* ================= READ ================= */

  list(): Observable<PayrollRun[]> {
    return of(this.runs);
  }

  getById(id: string): Observable<PayrollRun | undefined> {
    return of(this.runs.find((r) => r.id === id));
  }

  /* ================= HELPERS ================= */

  private replaceRun(run: PayrollRun): void {
    const idx = this.runs.findIndex((r) => r.id === run.id);
    if (idx >= 0) this.runs[idx] = run;
  }

  private mockAttendance(staffId: string, workingDays: number) {
    const seed = staffId.charCodeAt(staffId.length - 1) % 3;
    const lopDays = seed;
    const leaveDays = seed === 2 ? 1 : 0;

    return {
      workingDays,
      presentDays: workingDays - lopDays - leaveDays,
      leaveDays,
      lopDays,
    };
  }
}
