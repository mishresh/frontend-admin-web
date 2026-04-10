import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'vl-payslip-preview',
  standalone: true,
  imports: [CommonModule], // ✅ FIX: DatePipe now available
  templateUrl: './payslip-preview.component.html',
  styleUrls: ['./payslip-preview.component.scss'],
})
export class PayslipPreviewComponent {
  /* ================= SCHOOL ================= */
  @Input() schoolName = 'VidyarthiLekha Public School';
  @Input() schoolAddress = 'Kanpur, Uttar Pradesh';

  /* ================= META ================= */
  @Input() payslipNo = 'PS-2026-01-STF001';
  @Input() payrollMonth = 'January 2026';
  @Input() paymentDate = '2026-02-01';
  @Input() paymentMode: 'BANK_TRANSFER' | 'CHEQUE' = 'BANK_TRANSFER';
  @Input() paymentRef?: string;

  /* ================= STAFF ================= */
  @Input() staff!: {
    id: string;
    name: string;
    designation: string;
    department: string;
  };

  /* ================= ATTENDANCE ================= */
  @Input() attendance!: {
    workingDays: number;
    payableDays: number;
    lopDays: number;
  };

  /* ================= SALARY ================= */
  @Input() earnings!: {
    basic: number;
    hra: number;
    allowances: number;
  };

  @Input() deductions!: {
    pf?: number;
    esi?: number;
    tds?: number;
    other?: number;
  };

  /* ================= DERIVED ================= */
  get gross(): number {
    return (
      (this.earnings?.basic || 0) + (this.earnings?.hra || 0) + (this.earnings?.allowances || 0)
    );
  }

  get totalDeductions(): number {
    return (
      (this.deductions?.pf || 0) +
      (this.deductions?.esi || 0) +
      (this.deductions?.tds || 0) +
      (this.deductions?.other || 0)
    );
  }

  get netPay(): number {
    return this.gross - this.totalDeductions;
  }

  format(amount: number): string {
    return amount.toLocaleString('en-IN');
  }
}
