import { Routes } from '@angular/router';

import { PayrollDashboardPage } from './pages/payroll-dashboard/payroll-dashboard.page';
import { PayrollRunPage } from './pages/payroll-run/payroll-run.page';
import { PayslipDetailPage } from './pages/payslip-detail/payslip-detail.page';
import { PayScaleListPage } from './pages/pay-scale-list/pay-scale-list.page';
import { PayScaleEditorPage } from './pages/pay-scale-editor/pay-scale-editor.page';

export const PAYROLL_ROUTES: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'dashboard',
  },

  /* ================= DASHBOARD ================= */
  {
    path: 'dashboard',
    component: PayrollDashboardPage,
  },

  /* ================= RUN (NO ID) ================= */
  /**
   * When user clicks "Run Payroll" from sidebar,
   * we open PayrollRunPage without id.
   * It will auto-load latest run.
   */
  {
    path: 'run',
    component: PayrollRunPage,
  },

  /* ================= RUN (WITH ID) ================= */
  {
    path: 'run/:id',
    component: PayrollRunPage,
  },

  /* ================= PAYSLIP ================= */
  {
    path: 'payslip/:runId/:staffId',
    component: PayslipDetailPage,
  },

  /* Pay Scale Management */
  { path: 'pay-scale', component: PayScaleListPage },
  { path: 'pay-scale/edit/:id', component: PayScaleEditorPage },
];
