import { Injectable } from '@angular/core';
import { PayrollRun } from '../models/payroll-run.model';

@Injectable({ providedIn: 'root' })
export class PayrollDashboardService {
  buildKpis(run: PayrollRun) {
    const totalGross = run.entries.reduce((a, b) => a + b.earnings.gross, 0);
    const totalNet = run.entries.reduce((a, b) => a + b.netPay, 0);
    const lopTotal = run.entries.reduce((a, b) => a + b.lopDeduction, 0);

    return {
      staffCount: run.entries.length,
      totalGross,
      totalNet,
      lopTotal,
    };
  }
}
