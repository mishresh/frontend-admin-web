import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

import { RefundService } from '../../services/refund.service';
import { Refund, RefundStatus } from '../../models/refund.model';

type FilterKey = 'ALL' | 'REQUESTED' | 'APPROVED' | 'PROCESSED';

@Component({
  selector: 'app-refund-list-page',
  templateUrl: './refund-list.page.html',
  styleUrls: ['./refund-list.page.scss'],
})
export class RefundListPage implements OnInit {
  /* ================= DATA ================= */
  allRefunds: Refund[] = [];
  filteredRefunds: Refund[] = [];
  paginatedRefunds: Refund[] = [];

  /* ================= FILTER ================= */
  activeFilter: FilterKey = 'REQUESTED';

  /* ================= COUNTS ================= */
  counts = {
    all: 0,
    requested: 0,
    approved: 0,
    processed: 0,
  };

  /* ================= PAGINATION ================= */
  pageSize = 10;
  currentPage = 1;
  totalPages = 1;

  constructor(
    private refundService: RefundService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.loadRefunds();
  }

  /* ================= LOAD ================= */
  private loadRefunds(): void {
    this.refundService.list().subscribe((data) => {
      this.allRefunds = data;
      this.calculateCounts();
      this.applyFilter();
    });
  }

  /* ================= FILTERING ================= */
  setFilter(filter: FilterKey): void {
    this.activeFilter = filter;
    this.currentPage = 1;
    this.applyFilter();
  }

  private applyFilter(): void {
    this.filteredRefunds =
      this.activeFilter === 'ALL'
        ? this.allRefunds
        : this.allRefunds.filter((r) => r.status === this.activeFilter);

    this.setupPagination();
  }

  /* ================= PAGINATION ================= */
  private setupPagination(): void {
    this.totalPages = Math.max(1, Math.ceil(this.filteredRefunds.length / this.pageSize));

    this.updatePaginatedData();
  }

  private updatePaginatedData(): void {
    const start = (this.currentPage - 1) * this.pageSize;
    const end = start + this.pageSize;
    this.paginatedRefunds = this.filteredRefunds.slice(start, end);
  }

  nextPage(): void {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
      this.updatePaginatedData();
    }
  }

  prevPage(): void {
    if (this.currentPage > 1) {
      this.currentPage--;
      this.updatePaginatedData();
    }
  }

  /* ================= COUNTS ================= */
  private calculateCounts(): void {
    this.counts.all = this.allRefunds.length;
    this.counts.requested = this.allRefunds.filter((r) => r.status === 'REQUESTED').length;
    this.counts.approved = this.allRefunds.filter((r) => r.status === 'APPROVED').length;
    this.counts.processed = this.allRefunds.filter((r) => r.status === 'PROCESSED').length;
  }

  /* ================= ACTIONS ================= */
  view(refund: Refund): void {
    this.router.navigate(['/finance/refunds', refund.id]);
  }

  /* ================= UI HELPERS ================= */
  statusLabel(status: RefundStatus): string {
    switch (status) {
      case 'REQUESTED':
        return 'Pending Approval';
      case 'APPROVED':
        return 'Approved';
      case 'PROCESSED':
        return 'Completed';
      case 'REJECTED':
        return 'Rejected';
      default:
        return status;
    }
  }

  get rangeStart(): number {
    return this.filteredRefunds.length === 0 ? 0 : (this.currentPage - 1) * this.pageSize + 1;
  }

  get rangeEnd(): number {
    return Math.min(this.currentPage * this.pageSize, this.filteredRefunds.length);
  }
}
