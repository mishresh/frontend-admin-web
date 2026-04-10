import { Component, Input } from '@angular/core';

@Component({
  selector: 'vl-payslip-header',
  templateUrl: './payslip-header.component.html',
})
export class PayslipHeaderComponent {
  @Input() schoolName = 'VidyarthiLekha School';
  @Input() month!: string;
}
