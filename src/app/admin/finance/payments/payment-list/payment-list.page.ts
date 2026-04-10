// src/app/admin/finance/payments/payment-list/payment-list.page.ts

import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router'; // ✅ MISSING IMPORT FIXED

import { PaymentService } from '../../services/payment.service';
import { Payment, PaymentMode } from '../../models/payment.model';

type PaymentStatus = 'SUCCESS' | 'FAILED' | 'PENDING';

@Component({
  selector: 'app-payment-list-page',
  templateUrl: './payment-list.page.html',
  styleUrls: ['./payment-list.page.scss'],
})
export class PaymentListPage implements OnInit {
  allPayments: Payment[] = [];
  filteredPayments: Payment[] = [];

  /* ================= FILTERS ================= */

  fromDate = '';
  toDate = '';
  selectedMode: PaymentMode | '' = '';
  selectedStatus: PaymentStatus | '' = '';
  selectedClass = '';
  searchText = '';

  modes: PaymentMode[] = ['CASH', 'UPI', 'CARD', 'NET_BANKING', 'CHEQUE'];
  statuses: PaymentStatus[] = ['SUCCESS', 'FAILED', 'PENDING'];

  classes: string[] = [];

  constructor(
    private paymentService: PaymentService,
    private router: Router, // ✅ MISSING INJECTION FIXED
  ) {}

  ngOnInit(): void {
    this.loadPayments();
  }

  /* ================= LOAD ================= */

  private loadPayments(): void {
    this.paymentService.list().subscribe((data: Payment[]) => {
      this.allPayments = data;

      this.classes = Array.from(
        new Set(
          data
            .filter((p) => p.className && p.sectionName)
            .map((p) => `${p.className}-${p.sectionName}`),
        ),
      );

      this.applyFilters();
    });
  }

  /* ================= FILTERING ================= */

  applyFilters(): void {
    this.filteredPayments = this.allPayments.filter((p) => {
      const paymentTime = new Date(p.paymentDate).getTime();

      const fromMatch = !this.fromDate || paymentTime >= new Date(this.fromDate).getTime();

      const toMatch = !this.toDate || paymentTime <= new Date(this.toDate).getTime();

      const modeMatch = !this.selectedMode || p.mode === this.selectedMode;

      const statusMatch = !this.selectedStatus || p.status === this.selectedStatus;

      const classMatch =
        !this.selectedClass || `${p.className}-${p.sectionName}` === this.selectedClass;

      const search = this.searchText.trim().toLowerCase();
      const searchMatch =
        !search ||
        p.studentName.toLowerCase().includes(search) ||
        p.guardianName.toLowerCase().includes(search) ||
        p.receiptNo.toLowerCase().includes(search);

      return fromMatch && toMatch && modeMatch && statusMatch && classMatch && searchMatch;
    });
  }

  /* ================= RESET ================= */

  clearFilters(): void {
    this.fromDate = '';
    this.toDate = '';
    this.selectedMode = '';
    this.selectedStatus = '';
    this.selectedClass = '';
    this.searchText = '';
    this.applyFilters();
  }

  /* ================= NAVIGATION ================= */

  viewPayment(payment: Payment): void {
    this.router.navigate(['/finance/payments', payment.id]);
  }
}
