// src/app/admin/finance/fee-demand/fee-demand-list/fee-demand-list.page.ts

import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

import { FeeDemandService } from '../../services/fee-demand.service';
import { FeeDemand, FeeDemandStatus } from '../../models/fee-demand.model';

@Component({
  selector: 'app-fee-demand-list-page',
  templateUrl: './fee-demand-list.page.html',
  styleUrls: ['./fee-demand-list.page.scss'],
})
export class FeeDemandListPage implements OnInit {
  demands: FeeDemand[] = [];
  filtered: FeeDemand[] = [];

  showBulkModal = false;

  filterText = '';
  filterClass = '';
  filterStatus: FeeDemandStatus | '' = '';

  /* KPI metrics */
  totalDemand = 0;
  totalCollected = 0;
  totalOutstanding = 0;
  overdueCount = 0;

  constructor(
    private service: FeeDemandService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.service.list().subscribe((data) => {
      this.demands = data;
      this.calculateMetrics();
      this.applyFilters();
    });
  }

  applyFilters(): void {
    const q = this.filterText.toLowerCase();

    this.filtered = this.demands.filter(
      (d) =>
        (!q ||
          d.studentName.toLowerCase().includes(q) ||
          d.guardianName.toLowerCase().includes(q) ||
          d.admissionNo.toLowerCase().includes(q)) &&
        (!this.filterClass || d.className === this.filterClass) &&
        (!this.filterStatus || d.status === this.filterStatus),
    );
  }

  calculateMetrics(): void {
    this.totalDemand = this.demands.reduce((s, d) => s + d.totalAmount, 0);
    this.totalCollected = this.demands.reduce((s, d) => s + d.paidAmount, 0);
    this.totalOutstanding = this.demands.reduce((s, d) => s + d.balanceAmount, 0);
    this.overdueCount = this.demands.filter((d) => d.status === 'OVERDUE').length;
  }

  open(demand: FeeDemand): void {
    this.router.navigate(['/finance/feedemand', demand.id]);
  }
}
