import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'vl-generate-payroll-modal',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './generate-payroll-modal.component.html',
  styleUrls: ['./generate-payroll-modal.component.scss'],
})
export class GeneratePayrollModalComponent {
  month = '';
  workingDays = 26;
  previewOnly = true;

  @Output() generatePayroll = new EventEmitter<{
    month: string;
    workingDays: number;
    previewOnly: boolean;
  }>();

  @Output() close = new EventEmitter<void>();

  submit(): void {
    if (!this.month) {
      alert('Please select payroll month');
      return;
    }

    this.generatePayroll.emit({
      month: this.month,
      workingDays: this.workingDays,
      previewOnly: this.previewOnly,
    });
  }
}
