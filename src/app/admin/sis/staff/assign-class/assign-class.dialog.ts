import { Component, Input, Output, EventEmitter, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators, FormGroup } from '@angular/forms';
import { StaffService } from '../../services/staff.service';
import { ClassAssignment, StaffModel, ClassRole } from '../../models/staff.model';
import { isAcademicYearLocked } from '../../../../shared/utils/academic-year.util';

@Component({
  selector: 'app-assign-class-dialog',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './assign-class.dialog.html',
  styleUrls: ['./assign-class.dialog.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AssignClassDialog {
  @Input() staff!: StaffModel;
  @Output() close = new EventEmitter<void>();

  /* ===== Masters ===== */
  academicYears = ['2023-24', '2024-25', '2025-26'];
  classes = ['Nursery', 'LKG', 'UKG', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10'];
  sections = ['A', 'B', 'C'];
  subjects = ['English', 'Hindi', 'Maths', 'Science', 'EVS', 'Physics', 'Chemistry'];

  duplicateIndex: number | null = null;
  removeConfirmIndex: number | null = null;

  form!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private staffService: StaffService,
  ) {
    /* ✅ FormBuilder initialized correctly */
    this.form = this.fb.group({
      academicYear: ['2024-25', Validators.required],
      classId: ['', Validators.required],
      section: ['', Validators.required],
      role: ['CLASS_TEACHER' as ClassRole, Validators.required],
      subject: [''],
    });
  }

  /* =========================
   * HELPERS
   * ========================= */

  isTeacher(): boolean {
    return this.staff.role === 'TEACHER';
  }

  isLockedYear(): boolean {
    return isAcademicYearLocked(this.form.value.academicYear);
  }

  isAssignmentLocked(a: ClassAssignment): boolean {
    return isAcademicYearLocked(a.academicYear);
  }

  /* =========================
   * DUPLICATE (SAME YEAR)
   * ========================= */

  findDuplicateIndex(): number | null {
    const raw = this.form.value;

    const idx =
      this.staff.classAssignments?.findIndex((a) => {
        if (a.academicYear !== raw.academicYear) return false;
        if (a.classId !== raw.classId) return false;
        if (a.section !== raw.section) return false;
        if (a.role !== raw.role) return false;

        if (raw.role === 'SUBJECT_TEACHER') {
          return a.subject === raw.subject;
        }

        return true;
      }) ?? -1;

    return idx >= 0 ? idx : null;
  }

  /* =========================
   * CONFLICT (YEAR + CLASS)
   * ========================= */

  getConflict(): ClassAssignment | null {
    const raw = this.form.value;

    return (
      this.staff.classAssignments?.find(
        (a) =>
          a.academicYear === raw.academicYear &&
          a.classId === raw.classId &&
          a.section === raw.section,
      ) ?? null
    );
  }

  /* =========================
   * SUBMIT
   * ========================= */

  submit(): void {
    if (this.isLockedYear()) return;

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.duplicateIndex = this.findDuplicateIndex();
    const conflict = this.getConflict();

    if (conflict && this.duplicateIndex === null) {
      this.duplicateIndex = this.staff.classAssignments?.indexOf(conflict) ?? null;
      return;
    }

    if (this.duplicateIndex !== null) return;

    this.addAssignment();
  }

  private addAssignment(): void {
    const raw = this.form.value;

    const assignment: ClassAssignment = {
      academicYear: raw.academicYear,
      classId: raw.classId,
      section: raw.section,
      role: raw.role as ClassRole,
      subject: raw.role === 'SUBJECT_TEACHER' ? raw.subject || undefined : undefined,
    };

    this.staffService.assignClass(this.staff.id, assignment).subscribe(() => {
      this.form.reset({
        academicYear: raw.academicYear,
        role: 'CLASS_TEACHER',
      });
    });
  }

  /* =========================
   * REPLACE
   * ========================= */

  confirmReplace(): void {
    if (this.duplicateIndex === null) return;

    const raw = this.form.value;

    const updatedAssignment: ClassAssignment = {
      academicYear: raw.academicYear,
      classId: raw.classId,
      section: raw.section,
      role: raw.role as ClassRole,
      subject: raw.role === 'SUBJECT_TEACHER' ? raw.subject || undefined : undefined,
    };

    const updated =
      this.staff.classAssignments?.map((a, i) =>
        i === this.duplicateIndex ? updatedAssignment : a,
      ) ?? [];

    this.staffService.update(this.staff.id, { classAssignments: updated }).subscribe(() => {
      this.staff = { ...this.staff, classAssignments: updated };
      this.duplicateIndex = null;
    });
  }

  cancelReplace(): void {
    this.duplicateIndex = null;
  }

  /* =========================
   * REMOVE
   * ========================= */

  askRemove(i: number): void {
    this.removeConfirmIndex = i;
  }

  cancelRemove(): void {
    this.removeConfirmIndex = null;
  }

  confirmRemove(i: number): void {
    const updated = this.staff.classAssignments?.filter((_, idx) => idx !== i) ?? [];

    this.staffService.update(this.staff.id, { classAssignments: updated }).subscribe(() => {
      this.staff = { ...this.staff, classAssignments: updated };
      this.removeConfirmIndex = null;
    });
  }
}
