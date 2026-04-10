// src/app/admin/finance/fee-demand/fee-demand-detail/fee-demand-detail.page.ts

import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { FeeDemandService } from '../../services/fee-demand.service';
import { PaymentService } from '../../services/payment.service';

import { FeeDemand } from '../../models/fee-demand.model';
import { Payment } from '../../models/payment.model';

/**
 * Tabs shown in Fee Demand Ledger
 */
type TabKey = 'SUMMARY' | 'PAYMENTS' | 'ADJUSTMENTS' | 'HISTORY';

@Component({
  selector: 'app-fee-demand-detail-page',
  templateUrl: './fee-demand-detail.page.html',
  styleUrls: ['./fee-demand-detail.page.scss'],
})
export class FeeDemandDetailPage implements OnInit {
  /** Core data */
  demand!: FeeDemand;
  payments: Payment[] = [];

  /** UI state */
  activeTab: TabKey = 'SUMMARY';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private feeDemandService: FeeDemandService,
    private paymentService: PaymentService,
  ) {}

  /* =====================================================
   * INIT
   * ===================================================== */

  ngOnInit(): void {
    const demandId = this.route.snapshot.paramMap.get('id');

    if (!demandId) {
      this.router.navigate(['/finance/feedemand']);
      return;
    }

    this.loadDemand(demandId);
    this.loadPayments(demandId);
  }

  /* =====================================================
   * LOADERS
   * ===================================================== */

  private loadDemand(id: string): void {
    this.feeDemandService.getById(id).subscribe((d: FeeDemand | undefined) => {
      if (!d) {
        this.router.navigate(['/finance/feedemand']);
        return;
      }
      this.demand = d;
    });
  }

  private loadPayments(demandId: string): void {
    this.paymentService.list().subscribe((all: Payment[]) => {
      /**
       * Payment linkage priority:
       * 1. feeDemandId (new model)
       * 2. invoiceId (legacy compatibility)
       */
      this.payments = all.filter((p) => p.feeDemandId === demandId || p.invoiceId === demandId);
    });
  }

  /* =====================================================
   * ACTIONS
   * ===================================================== */

  /**
   * Collect payment via cashier flow
   */
  collectPayment(): void {
    this.router.navigate(['/finance/cashier'], {
      queryParams: { feeDemandId: this.demand.id },
    });
  }

  /**
   * Print demand / challan
   */
  printDemand(): void {
    alert(`Printing Fee Demand ${this.demand.demandNo}`);
  }

  /**
   * 🔥 CORRECT REFUND FLOW (FINAL)
   *
   * Rules:
   * - Refunds are always receipt-based
   * - Fee Demand is only a grouping context
   *
   * Flow:
   * - No payments → block refund
   * - One payment → auto-open refund modal
   * - Multiple payments → let user select receipt
   */
  initiateRefund(): void {
    if (!this.payments || this.payments.length === 0) {
      alert('No payments available for refund.');
      return;
    }

    // ✅ Exactly one payment → open refund modal directly
    if (this.payments.length === 1) {
      this.router.navigate(['/finance/payments', this.payments[0].id], {
        queryParams: { refund: 'true' },
      });
      return;
    }

    // ✅ Multiple payments → redirect to payment list (filtered UX)
    this.router.navigate(['/finance/payments'], {
      queryParams: { feeDemandId: this.demand.id },
    });
  }

  /**
   * Switch ledger tab
   */
  setTab(tab: TabKey): void {
    this.activeTab = tab;
  }

  /* =====================================================
   * HELPERS
   * ===================================================== */

  /**
   * Whether new payment can be collected
   */
  get canCollect(): boolean {
    return this.demand.status !== 'PAID' && this.demand.status !== 'CANCELLED';
  }

  /**
   * Human-readable status label
   */
  get statusLabel(): string {
    switch (this.demand.status) {
      case 'PAID':
        return 'Paid';
      case 'PARTIALLY_PAID':
        return 'Partially Paid';
      case 'OVERDUE':
        return 'Overdue';
      case 'CANCELLED':
        return 'Cancelled';
      default:
        return this.demand.status;
    }
  }
}
