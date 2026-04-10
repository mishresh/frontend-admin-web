// src/app/admin/finance/finance.module.ts
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

import { FINANCE_ROUTES } from './finance.routes';
import { SharedModule } from '../../shared/shared.module';

/* =========================
 * FEES
 * ========================= */
import { FeeStructureListPage } from './fees/fee-structure-list/fee-structure-list.page';
import { FeeStructureEditorPage } from './fees/fee-structure-editor/fee-structure-editor.page';

/* =========================
 * FEE DEMAND (renamed from invoices)
 * ========================= */
import { FeeDemandListPage } from './feedemand/fee-demand-list/fee-demand-list.page';
import { FeeDemandDetailPage } from './feedemand/fee-demand-detail/fee-demand-detail.page';
import { BulkGenerateModalComponent } from './feedemand/bulk-generate-modal/bulk-generate-modal.component';

/* =========================
 * CASHIER
 * ========================= */
import { ClassFeeCollectionPage } from './cashier/pages/class-fee-collection/class-fee-collection.page';
import { CollectFeeDrawerComponent } from './cashier/components/collect-fee-drawer/collect-fee-drawer.component';
import { ReceiptPreviewComponent } from './cashier/components/receipt-preview/receipt-preview.component';

/* =========================
 * PAYMENTS
 * ========================= */
import { PaymentListPage } from './payments/payment-list/payment-list.page';
import { PaymentDetailPage } from './payments/payment-detail/payment-detail.page';

/* =========================
 * REFUNDS
 * ========================= */
import { RefundListPage } from './refunds/refund-list/refund-list.page';
import { RefundDetailPage } from './refunds/refund-detail/refund-detail.page';
import { RefundRequestModal } from './refunds/refund-request-modal/refund-request.modal';

/* =========================
 * RECONCILIATION
 * ========================= */
import { BankImportPage } from './reconciliation/bank-import/bank-import.page';
import { ReconciliationMatcherPage } from './reconciliation/reconciliation-matcher/reconciliation-matcher.page';

/* =========================
 * REPORTS
 * ========================= */
import { ReportsHomePage } from './reports/reports-home/reports-home.page';

/* =========================
 * SETTINGS
 * ========================= */
import { FeeHeadsPage } from './settings/fee-heads/fee-heads.page';
import { PaymentModesPage } from './settings/payment-modes/payment-modes.page';
import { ReceiptTemplatesPage } from './settings/receipt-templates/receipt-templates.page';

import { PayScaleListPage } from './payroll/pages/pay-scale-list/pay-scale-list.page';
import { PayScaleEditorPage } from './payroll/pages/pay-scale-editor/pay-scale-editor.page';

@NgModule({
  imports: [
    CommonModule, // pipes: date, number, lowercase
    FormsModule, // ngModel
    ReactiveFormsModule, // reactive forms
    SharedModule,
    RouterModule.forChild(FINANCE_ROUTES),
  ],
  declarations: [
    /* FEES */
    FeeStructureListPage,
    FeeStructureEditorPage,

    /* FEE DEMAND */
    FeeDemandListPage,
    FeeDemandDetailPage,
    BulkGenerateModalComponent,

    /* CASHIER */
    ClassFeeCollectionPage,
    CollectFeeDrawerComponent,
    ReceiptPreviewComponent,

    /* PAYMENTS */
    PaymentListPage,
    PaymentDetailPage,

    /* REFUNDS */
    RefundListPage,
    RefundDetailPage,
    RefundRequestModal,

    /* RECONCILIATION */
    BankImportPage,
    ReconciliationMatcherPage,

    /* REPORTS */
    ReportsHomePage,

    /* SETTINGS */
    FeeHeadsPage,
    PaymentModesPage,
    ReceiptTemplatesPage,

    PayScaleListPage,
    PayScaleEditorPage,
  ],
})
export class FinanceModule {}
