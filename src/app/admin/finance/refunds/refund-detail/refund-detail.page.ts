import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { RefundService } from '../../services/refund.service';
import { PaymentService } from '../../services/payment.service';
import { FeeDemandService } from '../../services/fee-demand.service';

import { Refund } from '../../models/refund.model';
import { Payment } from '../../models/payment.model';
import { FeeDemand } from '../../models/fee-demand.model';

@Component({
  selector: 'app-refund-detail-page',
  templateUrl: './refund-detail.page.html',
  styleUrls: ['./refund-detail.page.scss'],
})
export class RefundDetailPage implements OnInit {
  refund!: Refund;

  payment?: Payment;
  feeDemand?: FeeDemand;

  approvalNote = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private refundService: RefundService,
    private paymentService: PaymentService,
    private feeDemandService: FeeDemandService,
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (!id) {
      this.router.navigate(['/finance/refunds']);
      return;
    }

    this.loadRefund(id);
  }

  /* ================= LOADERS ================= */

  private loadRefund(id: string): void {
    this.refundService.getById(id).subscribe((r: Refund | undefined) => {
      if (!r) {
        this.router.navigate(['/finance/refunds']);
        return;
      }

      this.refund = r;
      this.loadPayment(r.paymentId);
    });
  }

  private loadPayment(paymentId: string): void {
    this.paymentService.getById(paymentId).subscribe((p: Payment | undefined) => {
      if (!p) return;

      this.payment = p;

      if (p.feeDemandId) {
        this.loadFeeDemand(p.feeDemandId);
      }
    });
  }

  private loadFeeDemand(feeDemandId: string): void {
    this.feeDemandService.getById(feeDemandId).subscribe((d: FeeDemand | undefined) => {
      this.feeDemand = d;
    });
  }

  /* ================= ACTIONS ================= */

  approve(): void {
    if (!this.approvalNote.trim()) {
      alert('Approval note is mandatory');
      return;
    }

    this.refundService
      .update(this.refund.id, {
        ...this.refund,
        status: 'APPROVED',
        approvalNote: this.approvalNote,
        approvedAt: new Date().toISOString(),
      })
      .subscribe(() => {
        alert('Refund approved');
        this.router.navigate(['/finance/refunds']);
      });
  }

  reject(): void {
    if (!this.approvalNote.trim()) {
      alert('Rejection reason is mandatory');
      return;
    }

    this.refundService
      .update(this.refund.id, {
        ...this.refund,
        status: 'REJECTED',
        approvalNote: this.approvalNote,
      })
      .subscribe(() => {
        alert('Refund rejected');
        this.router.navigate(['/finance/refunds']);
      });
  }

  process(): void {
    this.refundService
      .update(this.refund.id, {
        ...this.refund,
        status: 'PROCESSED',
        processedAt: new Date().toISOString(),
      })
      .subscribe(() => {
        alert('Refund processed');
        this.router.navigate(['/finance/refunds']);
      });
  }

  /* ================= NAVIGATION HELPERS ================= */

  goToPayment(): void {
    if (!this.payment) return;
    this.router.navigate(['/finance/payments', this.payment.id]);
  }

  goToFeeDemand(): void {
    if (!this.feeDemand) return;
    this.router.navigate(['/finance/feedemand', this.feeDemand.id]);
  }
}
