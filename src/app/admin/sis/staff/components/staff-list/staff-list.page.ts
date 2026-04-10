import { Component, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BehaviorSubject, combineLatest, map, Observable } from 'rxjs';
import { Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';

import { StaffService } from '../../../services/staff.service';
import { ClassService } from '../../../services/class.service';
import { StaffModel, StaffRole, ClassAssignment } from '../../../models/staff.model';
import { StaffProfilePage } from '../staff-profile/staff-profile.page';

/* ============================================================
 * UI-SAFE VIEW MODEL (CRITICAL)
 * ============================================================ */
type StaffListVM = StaffModel & {
  classAssignments: ClassAssignment[]; // ✅ NEVER undefined
};

@Component({
  selector: 'admin-staff-list-page',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule, StaffProfilePage],
  templateUrl: './staff-list.page.html',
  styleUrls: ['./staff-list.page.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StaffListPage {
  /* ================= STATE ================= */

  private readonly raw$ = new BehaviorSubject<StaffListVM[]>([]);
  private readonly query$ = new BehaviorSubject<string>('');
  private readonly role$ = new BehaviorSubject<StaffRole | 'ALL'>('ALL');

  roles: (StaffRole | 'ALL')[] = [
    'ALL',
    'TEACHER',
    'ADMIN',
    'HR',
    'SUPPORT',
    'PRINCIPAL',
    'ACCOUNTANT',
    'TRANSPORT',
    'LIBRARIAN',
    'COUNSELLOR',
  ];

  selectedStaffId: string | null = null;

  /* ================= VIEW ================= */

  readonly view$: Observable<StaffListVM[]> = combineLatest([
    this.raw$,
    this.query$,
    this.role$,
  ]).pipe(
    map(([list, query, role]) => {
      let data = [...list];
      const q = query.trim().toLowerCase();

      if (role !== 'ALL') {
        data = data.filter((s) => s.role === role);
      }

      if (q) {
        data = data.filter((s) => {
          if (s.displayName.toLowerCase().includes(q)) return true;
          if (s.employeeId.toLowerCase().includes(q)) return true;
          if (s.primaryMobile?.includes(q)) return true;

          return s.classAssignments.some((c) =>
            `${c.classId} ${c.section}`.toLowerCase().includes(q),
          );
        });
      }

      return data;
    }),
  );

  /* ================= INIT ================= */

  constructor(
    private staffService: StaffService,
    private classService: ClassService,
    private router: Router,
  ) {
    this.staffService.list().subscribe((data) => {
      this.raw$.next(data.map((s) => this.toVM(s)));
    });
  }

  /* ================= NORMALIZATION ================= */

  private toVM(staff: StaffModel): StaffListVM {
    return {
      ...staff,
      classAssignments: staff.classAssignments ?? [], // 🔒 compile-time safe
    };
  }

  /* ================= FILTER EVENTS ================= */

  onSearch(value: string): void {
    this.query$.next(value);
  }

  onRole(value: StaffRole | 'ALL'): void {
    this.role$.next(value);
  }

  /* ================= PROFILE ================= */

  openProfile(id: string): void {
    this.selectedStaffId = id;
  }

  closeProfile(): void {
    this.selectedStaffId = null;
  }

  trackById(_: number, staff: StaffListVM): string {
    return staff.id;
  }

  /* ================= CLASS NAVIGATION ================= */

  openClass(a: ClassAssignment, event: Event): void {
    event.stopPropagation();

    const resolvedId = this.classService.resolveClassId(a.classId, a.section, '2025-26');

    if (!resolvedId) {
      alert('Class not available for current academic year');
      return;
    }

    this.router.navigate(['/sis/classes', resolvedId]);
  }

  getPrimaryAssignment(staff: StaffListVM): ClassAssignment | null {
    return staff.classAssignments.length ? staff.classAssignments[0] : null;
  }
}
