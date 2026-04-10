import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

import { PayScaleService } from '../../services/pay-scale.service';
import { PayScale } from '../../models/pay-scale.model';

@Component({
  selector: 'app-pay-scale-list-page',
  templateUrl: './pay-scale-list.page.html',
  styleUrls: ['./pay-scale-list.page.scss'],
})
export class PayScaleListPage implements OnInit {
  scales: PayScale[] = [];
  loading = true;

  constructor(
    private service: PayScaleService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  private load(): void {
    this.service.list().subscribe((s) => {
      this.scales = s;
      this.loading = false;
    });
  }

  edit(scale: PayScale): void {
    this.router.navigate(['/finance/payroll/pay-scale/edit', scale.id]);
  }

  create(): void {
    this.router.navigate(['/finance/payroll/pay-scale/edit', 'new']);
  }

  format(n?: number): string {
    return n ? n.toLocaleString('en-IN') : '-';
  }
}
