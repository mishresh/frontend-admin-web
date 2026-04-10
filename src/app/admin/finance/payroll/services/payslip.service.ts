import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Payslip } from '../models/payslip.model';

@Injectable({ providedIn: 'root' })
export class PayslipService {
  /* =========================================================
   * MOCK DATA STORE (Replace with API later)
   * ========================================================= */

  private readonly store: Payslip[] = [
    {
      id: 'PS-2026-01-STF-001',
      month: '2026-01',

      staffId: 'STF-001',
      staffName: 'Ramesh Kumar',
      role: 'Senior Mathematics Teacher',
      department: 'Academics',

      attendance: {
        workingDays: 26,
        presentDays: 24,
        leaveDays: 1,
        lopDays: 1,
        payableDays: 25,
      },

      earnings: {
        basic: 28000,
        hra: 8000,
        allowances: 4500,
      },

      deductions: {
        pf: 1800,
        tds: 700,
        lop: 1712,
      },

      grossPay: 40500,
      totalDeductions: 4212,
      netPay: 36288,

      paymentMode: 'BANK_TRANSFER',
      bankRef: 'HDFC/NEFT/982334234',

      audit: {
        payrollRunId: 'PR-2026-01',
        generatedAt: '2026-02-01T10:15:00',
        generatedBy: 'System',
        approvedBy: 'Finance Manager',
        paidAt: '2026-02-01T14:30:00',
      },

      status: 'PAID',
    },
  ];

  /* =========================================================
   * API-LIKE METHODS
   * ========================================================= */

  list(): Observable<Payslip[]> {
    return of(this.store);
  }

  getById(id: string): Observable<Payslip | undefined> {
    return of(this.store.find((p) => p.id === id));
  }

  listByStaff(staffId: string): Observable<Payslip[]> {
    return of(this.store.filter((p) => p.staffId === staffId));
  }

  listByMonth(month: string): Observable<Payslip[]> {
    return of(this.store.filter((p) => p.month === month));
  }

  /* =========================================================
   * HELPERS (UI CALCULATIONS – SAFE)
   * ========================================================= */

  calculateGross(p: Payslip): number {
    const e = p.earnings;
    return (
      (e.basic || 0) + (e.hra || 0) + (e.allowances || 0) + (e.incentives || 0) + (e.arrears || 0)
    );
  }

  calculateTotalDeductions(p: Payslip): number {
    const d = p.deductions;
    return (
      (d.pf || 0) +
      (d.esi || 0) +
      (d.tds || 0) +
      (d.lop || 0) +
      (d.advanceRecovery || 0) +
      (d.other || 0)
    );
  }
}
