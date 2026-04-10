import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { PaymentService } from '../../services/payment.service';
import { FeeDemandService } from '../../services/fee-demand.service';

import { Payment } from '../../models/payment.model';
import { FeeDemand } from '../../models/fee-demand.model';

@Component({
  selector: 'app-payment-detail-page',
  templateUrl: './payment-detail.page.html',
  styleUrls: ['./payment-detail.page.scss'],
})
export class PaymentDetailPage implements OnInit {
  payment!: Payment;
  feeDemand?: FeeDemand;

  /** Refund modal visibility */
  showRefundModal = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private paymentService: PaymentService,
    private feeDemandService: FeeDemandService,
  ) {}

  ngOnInit(): void {
    const paymentId = this.route.snapshot.paramMap.get('id');

    if (!paymentId) {
      this.router.navigate(['/finance/payments']);
      return;
    }

    this.loadPayment(paymentId);

    /**
     * ✅ AUTO-OPEN REFUND MODAL
     * Triggered when navigated from Fee Demand page
     * Example:
     * /finance/payments/PAY-003?refund=true
     */
    const refundRequested = this.route.snapshot.queryParamMap.get('refund');
    if (refundRequested === 'true') {
      this.showRefundModal = true;
    }
  }

  /* ================= LOADERS ================= */

  private loadPayment(paymentId: string): void {
    this.paymentService.getById(paymentId).subscribe((payment) => {
      if (!payment) {
        this.router.navigate(['/finance/payments']);
        return;
      }

      this.payment = payment;

      if (payment.feeDemandId) {
        this.loadFeeDemand(payment.feeDemandId);
      }
    });
  }

  private loadFeeDemand(feeDemandId: string): void {
    this.feeDemandService.getById(feeDemandId).subscribe((demand) => {
      this.feeDemand = demand;
    });
  }

  /* ================= ACTIONS ================= */

  printReceipt(): void {
    alert(`Printing receipt ${this.payment.receiptNo}`);
  }

  /** Manual refund trigger from Payment page */
  openRefund(): void {
    this.showRefundModal = true;
  }

  /** After refund request is submitted */
  onRefundSubmitted(): void {
    this.showRefundModal = false;

    // 🔒 Optional future enhancement:
    // reload payment / disable refund button / show refund badge
  }

  goToFeeDemand(): void {
    if (!this.feeDemand) return;
    this.router.navigate(['/finance/feedemand', this.feeDemand.id]);
  }
}
