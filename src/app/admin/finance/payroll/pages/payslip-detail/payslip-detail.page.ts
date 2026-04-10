import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PayslipService } from '../../services/payslip.service';
import { Payslip } from '../../models/payslip.model';

@Component({
  selector: 'app-payslip-detail-page',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './payslip-detail.page.html',
  styleUrls: ['./payslip-detail.page.scss'],
})
export class PayslipDetailPage implements OnInit {
  payslip!: Payslip;

  constructor(private payslipService: PayslipService) {}

  ngOnInit(): void {
    // Later: fetch from route param
    const payslipId = 'PS-2026-01-STF-001';

    this.payslipService.getById(payslipId).subscribe((p) => {
      if (p) this.payslip = p;
    });
  }

  print(): void {
    window.print();
  }

  format(amount: number | undefined): string {
    return (amount || 0).toLocaleString('en-IN');
  }

  totalEarnings(): number {
    const e = this.payslip.earnings;
    return (
      (e.basic || 0) + (e.hra || 0) + (e.allowances || 0) + (e.incentives || 0) + (e.arrears || 0)
    );
  }

  totalDeductions(): number {
    const d = this.payslip.deductions;
    return (
      (d.pf || 0) +
      (d.esi || 0) +
      (d.tds || 0) +
      (d.lop || 0) +
      (d.advanceRecovery || 0) +
      (d.other || 0)
    );
  }
}
