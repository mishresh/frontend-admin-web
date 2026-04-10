// src/app/admin/finance/finance.routes.ts
import { Routes } from '@angular/router';

/* FEES */
import { FeeStructureListPage } from './fees/fee-structure-list/fee-structure-list.page';
import { FeeStructureEditorPage } from './fees/fee-structure-editor/fee-structure-editor.page';

/* FEE DEMAND */
import { FeeDemandListPage } from './feedemand/fee-demand-list/fee-demand-list.page';
import { FeeDemandDetailPage } from './feedemand/fee-demand-detail/fee-demand-detail.page';

/* CASHIER */
import { ClassFeeCollectionPage } from './cashier/pages/class-fee-collection/class-fee-collection.page';

/* PAYMENTS */
import { PaymentListPage } from './payments/payment-list/payment-list.page';
import { PaymentDetailPage } from './payments/payment-detail/payment-detail.page';

/* REFUNDS */
import { RefundListPage } from './refunds/refund-list/refund-list.page';
import { RefundDetailPage } from './refunds/refund-detail/refund-detail.page';

/* RECONCILIATION */
import { BankImportPage } from './reconciliation/bank-import/bank-import.page';
import { ReconciliationMatcherPage } from './reconciliation/reconciliation-matcher/reconciliation-matcher.page';

/* REPORTS */
import { ReportsHomePage } from './reports/reports-home/reports-home.page';

/* SETTINGS */
import { FeeHeadsPage } from './settings/fee-heads/fee-heads.page';
import { PaymentModesPage } from './settings/payment-modes/payment-modes.page';
import { ReceiptTemplatesPage } from './settings/receipt-templates/receipt-templates.page';

/* PAYROLL ROUTES */
import { PAYROLL_ROUTES } from './payroll/payroll.routes';

export const FINANCE_ROUTES: Routes = [
  /* DEFAULT LANDING */
  { path: '', redirectTo: 'fees', pathMatch: 'full' },

  /* ================= FEES ================= */
  { path: 'fees', component: FeeStructureListPage },
  { path: 'fees/new', component: FeeStructureEditorPage },
  { path: 'fees/:id', component: FeeStructureEditorPage },

  /* ================= FEE DEMAND ================= */
  { path: 'feedemand', component: FeeDemandListPage },
  { path: 'feedemand/:id', component: FeeDemandDetailPage },

  /* ================= CASHIER ================= */
  { path: 'cashier', component: ClassFeeCollectionPage },

  /* ================= PAYMENTS ================= */
  { path: 'payments', component: PaymentListPage },
  { path: 'payments/:id', component: PaymentDetailPage },

  /* ================= REFUNDS ================= */
  { path: 'refunds', component: RefundListPage },
  { path: 'refunds/:id', component: RefundDetailPage },

  /* ================= RECONCILIATION ================= */
  { path: 'reconciliation', component: BankImportPage },
  { path: 'reconciliation/match', component: ReconciliationMatcherPage },

  /* ================= REPORTS ================= */
  { path: 'reports', component: ReportsHomePage },

  /* ================= SETTINGS ================= */
  { path: 'settings/fee-heads', component: FeeHeadsPage },
  { path: 'settings/payment-modes', component: PaymentModesPage },
  { path: 'settings/receipt-templates', component: ReceiptTemplatesPage },

  /* ================= PAYROLL ================= */
  {
    path: 'payroll',
    children: PAYROLL_ROUTES,
  },
];
