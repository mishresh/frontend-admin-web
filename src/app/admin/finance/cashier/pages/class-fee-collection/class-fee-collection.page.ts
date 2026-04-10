import { Component, OnInit, OnDestroy } from '@angular/core';
import { FormControl } from '@angular/forms';
import { Subject, combineLatest, startWith, takeUntil } from 'rxjs';

import { CashierService, CashierFilters } from '../../services/cashier.service';
import { ClassFeeStatus } from '../../models/class-fee-status.model';

type FeeStatusFilter = 'ALL' | 'PENDING' | 'PARTIAL' | 'PAID';

@Component({
  selector: 'vl-class-fee-collection',
  templateUrl: './class-fee-collection.page.html',
  styleUrls: ['./class-fee-collection.page.scss'],
})
export class ClassFeeCollectionPage implements OnInit, OnDestroy {
  /* =========================
   * DATA
   * ========================= */
  students: ClassFeeStatus[] = [];
  selectedStudent?: ClassFeeStatus;

  /** Pagination meta (UI only for now) */
  totalCount = 0;

  /* =========================
   * FILTER CONTROLS
   * ========================= */
  academicYearCtrl = new FormControl('2025-26');
  classCtrl = new FormControl<string>('ALL');
  sectionCtrl = new FormControl<string>('ALL');
  statusCtrl = new FormControl<FeeStatusFilter>('ALL');

  /** Unified smart search */
  searchCtrl = new FormControl('');

  /* =========================
   * CLASS / SECTION META
   * ========================= */
  classes = [
    { value: 'ALL', label: 'All Classes' },
    { value: '1', label: 'Class 1' },
    { value: '2', label: 'Class 2' },
    { value: '3', label: 'Class 3' },
    { value: '4', label: 'Class 4' },
    { value: '5', label: 'Class 5' },
    { value: '6', label: 'Class 6' },
    { value: '7', label: 'Class 7' },
    { value: '8', label: 'Class 8' },
    { value: '9', label: 'Class 9' },
    { value: '10', label: 'Class 10' },
    { value: '11', label: 'Class 11' },
    { value: '12', label: 'Class 12' },
  ];

  sectionsMap: Record<string, string[]> = {
    ALL: ['ALL'],
    '1': ['A', 'B'],
    '2': ['A', 'B'],
    '3': ['A', 'B'],
    '4': ['A', 'B'],
    '5': ['A', 'B', 'C'],
    '6': ['A', 'B'],
    '7': ['A', 'B'],
    '8': ['A', 'B'],
    '9': ['A', 'B'],
    '10': ['A', 'B'],
    '11': ['SCI', 'COM'],
    '12': ['SCI', 'COM'],
  };

  sections: string[] = ['ALL'];

  private destroy$ = new Subject<void>();

  constructor(private cashierService: CashierService) {}

  ngOnInit(): void {
    /* Update sections when class changes */
    this.classCtrl.valueChanges
      .pipe(startWith(this.classCtrl.value), takeUntil(this.destroy$))
      .subscribe((cls) => {
        const key = cls || 'ALL';
        this.sections = this.sectionsMap[key] || ['ALL'];
        this.sectionCtrl.setValue('ALL', { emitEvent: false });
      });

    /* React to all filters */
    combineLatest([
      this.academicYearCtrl.valueChanges.pipe(startWith(this.academicYearCtrl.value)),
      this.classCtrl.valueChanges.pipe(startWith(this.classCtrl.value)),
      this.sectionCtrl.valueChanges.pipe(startWith(this.sectionCtrl.value)),
      this.statusCtrl.valueChanges.pipe(startWith(this.statusCtrl.value)),
      this.searchCtrl.valueChanges.pipe(startWith('')),
    ])
      .pipe(takeUntil(this.destroy$))
      .subscribe(() => this.applyFilters());
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  /* =========================
   * FILTER LOGIC
   * ========================= */
  private applyFilters(): void {
    const status =
      this.statusCtrl.value && this.statusCtrl.value !== 'ALL' ? this.statusCtrl.value : undefined;

    const query = this.searchCtrl.value?.trim();

    const filters: CashierFilters = {
      academicYear: this.academicYearCtrl.value!,
      className: this.classCtrl.value!,
      sectionName: this.sectionCtrl.value!,
      status,

      // ✅ Map unified search to both fields
      studentQuery: query || undefined,
      guardianQuery: query || undefined,
    };

    this.cashierService
      .getFilteredFees(filters)
      .pipe(takeUntil(this.destroy$))
      .subscribe((res) => {
        this.students = res.slice(0, 10); // UI limit
        this.totalCount = res.length;
      });
  }

  /* =========================
   * UI ACTIONS
   * ========================= */
  openCollectDrawer(student: ClassFeeStatus): void {
    if (student.status === 'PAID') return;
    this.selectedStudent = student;
  }

  closeDrawer(): void {
    this.selectedStudent = undefined;
  }
}
