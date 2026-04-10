import { Component, EventEmitter, Input, Output, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  standalone: true,
  selector: 'app-academic-year-rollover',
  imports: [CommonModule, FormsModule],
  templateUrl: './academic-year-rollover.dialog.html',
  styleUrls: ['./academic-year-rollover.dialog.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AcademicYearRolloverDialog {
  /** Number of staff whose assignments will be applied */
  @Input() staffCount = 0;

  /** User cancels the dialog */
  @Output() cancel = new EventEmitter<void>();

  /** Rollover successfully completed */
  @Output() completed = new EventEmitter<void>();

  confirmText = '';
  reason = '';

  get canFinalize(): boolean {
    return this.confirmText === 'CONFIRM' && this.reason.trim().length >= 10;
  }

  finalize(): void {
    if (!this.canFinalize) return;

    // TODO: Replace with backend API call
    console.log('[AcademicYearRollover]', {
      reason: this.reason,
      staffCount: this.staffCount,
    });

    alert('Academic year rollover completed successfully.');
    this.completed.emit();
  }
}
