import { Component, Input, Output, EventEmitter, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuditLogService } from '../../../../../shared/audit/audit-log.service';
import { isAcademicYearLocked } from '../../../../../shared/utils/academic-year.util';

interface Student {
  id: string;
  name: string;
  classId: string;
  section: string;
  academicYear: string;
}

@Component({
  selector: 'app-student-promotion-wizard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './student-promotion-wizard.dialog.html',
  styleUrls: ['./student-promotion-wizard.dialog.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StudentPromotionWizardDialog {
  @Input() students: Student[] = [];
  @Output() close = new EventEmitter<void>();

  academicYears: string[] = ['2024-25', '2025-26'];
  fromYear = '2024-25';
  toYear = '2025-26';

  previewGenerated = false;
  applied = false;

  preview: { promoted: number; skipped: number } = {
    promoted: 0,
    skipped: 0,
  };

  private readonly promotionMap: Record<string, string> = {
    Nursery: 'LKG',
    LKG: 'UKG',
    UKG: '1',
    '1': '2',
    '2': '3',
    '3': '4',
    '4': '5',
    '5': '6',
    '6': '7',
    '7': '8',
    '8': '9',
    '9': '10',
  };

  constructor(private audit: AuditLogService) {}

  /* =========================
   * LOCK CHECK
   * ========================= */
  isTargetLocked(): boolean {
    return isAcademicYearLocked(this.toYear);
  }

  /* =========================
   * PREVIEW
   * ========================= */
  generatePreview(): void {
    let promoted = 0;
    let skipped = 0;

    const sourceStudents = this.students.filter((s) => s.academicYear === this.fromYear);

    for (const s of sourceStudents) {
      const nextClass = this.promotionMap[s.classId];

      if (!nextClass) {
        skipped++;
        continue;
      }

      const alreadyPromoted = this.students.some(
        (t) =>
          t.id === s.id &&
          t.academicYear === this.toYear &&
          t.classId === nextClass &&
          t.section === s.section,
      );

      alreadyPromoted ? skipped++ : promoted++;
    }

    this.preview = { promoted, skipped };
    this.previewGenerated = true;
  }

  /* =========================
   * APPLY PROMOTION (UI-ONLY)
   * ========================= */
  applyPromotion(): void {
    if (this.isTargetLocked()) return;

    this.audit.log({
      actor: 'Admin',
      action: 'STUDENT_PROMOTION',
      entityType: 'AcademicYear',
      entityRef: `${this.fromYear} → ${this.toYear}`,
      details: `Promoted students to next class for academic year ${this.toYear}`,
    });

    this.applied = true;
  }
}
