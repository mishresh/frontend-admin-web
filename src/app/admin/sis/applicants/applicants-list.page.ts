// src/app/admin/sis/applicants/pages/applicants-list/applicants-list.page.ts

import { Component, ChangeDetectionStrategy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { BehaviorSubject, combineLatest, Observable, of } from 'rxjs';
import { catchError, map, switchMap } from 'rxjs/operators';

import { ApplicantModel, ApplicantStatus } from '../models/applicant.model';
import { ApplicantService } from '../services/applicant.service';

@Component({
  selector: 'admin-applicants-list-page',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './applicants-list.page.html',
  styleUrls: ['./applicants-list.page.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ApplicantsListPage implements OnInit {
  private applicantPage$ = new BehaviorSubject<ApplicantModel[]>([]);
  private totalRecords$ = new BehaviorSubject<number>(0);
  private loading$ = new BehaviorSubject<boolean>(false);
  private error$ = new BehaviorSubject<string | null>(null);

  private academicYear$ = new BehaviorSubject<string>('2025-26');
  private class$ = new BehaviorSubject<string>('ALL');
  private status$ = new BehaviorSubject<ApplicantStatus | 'ALL'>('ALL');
  private search$ = new BehaviorSubject<string>('');

  readonly view$: Observable<ApplicantModel[]> = combineLatest([
    this.applicantPage$.asObservable(),
    this.search$,
  ]).pipe(
    map(([list, search]) => {
      if (!search) return list;
      const q = search.toLowerCase();
      return list.filter(
        (a) =>
          a.studentName.toLowerCase().includes(q) ||
          a.guardianName.toLowerCase().includes(q) ||
          a.mobile.includes(q) ||
          a.applicantNo.toLowerCase().includes(q),
      );
    }),
  );

  loadingState$ = this.loading$.asObservable();
  errorMessage$ = this.error$.asObservable();

  constructor(private service: ApplicantService) {}

  ngOnInit(): void {
    this.loadApplicants(1, 10); // Default page and size
  }

  private loadApplicants(page: number, size: number): void {
    this.loading$.next(true);
    this.error$.next(null);

    this.service.getApplicants(page, size).subscribe({
      next: (response) => {
        this.applicantPage$.next(response.items);
        this.totalRecords$.next(response.total || 0);
        this.loading$.next(false);
      },
      error: () => {
        this.error$.next('Unable to load applicants. Please try again.');
        this.applicantPage$.next([]);
        this.totalRecords$.next(0);
        this.loading$.next(false);
      },
    });
  }

  onSearch(query: string): void {
    this.search$.next(query);
  }

  /* ================= UI HELPERS ================= */

  completedDocs(a: ApplicantModel): number {
    return a.documents?.filter((d) => d.uploaded && d.status === 'VERIFIED').length ?? 0;
  }

  totalDocs(a: ApplicantModel): number {
    return a.documents?.length ?? 0;
  }

  docStatusClass(a: ApplicantModel): string {
    const done = this.completedDocs(a);
    const total = this.totalDocs(a);

    if (!total) return 'missing';
    if (done === total) return 'complete';
    if (done > 0) return 'partial';
    return 'missing';
  }

  statusLabel(a: ApplicantModel): string {
    switch (a.status) {
      case 'DRAFT':
        return 'Draft';
      case 'SUBMITTED':
        return 'Submitted - Docs Pending';
      case 'VERIFIED':
        return 'Verified - Awaiting Approval';
      case 'APPROVED':
        return 'Approved - Ready to Enroll';
      default:
        return a.status;
    }
  }

  statusClass(a: ApplicantModel): string {
    switch (a.status) {
      case 'DRAFT':
        return 'draft';
      case 'SUBMITTED':
        return 'submitted';
      case 'VERIFIED':
        return 'verified';
      case 'APPROVED':
        return 'approved';
      default:
        return '';
    }
  }

  hasPhoto(a: ApplicantModel): boolean {
    return a.documents?.some(
      (d) => d.type === 'Student Photo' && d.uploaded && d.status === 'VERIFIED',
    );
  }

  filterAcademicYear(v: string) {
    this.academicYear$.next(v);
  }

  filterClass(v: string) {
    this.class$.next(v);
  }

  filterStatus(v: ApplicantStatus | 'ALL') {
    this.status$.next(v);
  }

  search(v: string) {
    this.search$.next(v.trim());
  }

  exportCsv(data: ApplicantModel[]) {
    if (!data.length) return;

    const headers = ['Applicant No', 'Student', 'Class', 'Guardian', 'Mobile', 'Status'];

    const rows = data.map((a) => [
      a.applicantNo,
      a.studentName,
      a.appliedClass,
      a.guardianName,
      a.mobile,
      a.status,
    ]);

    const csv = [headers, ...rows].map((r) => r.join(',')).join('\n');

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);

    const link = document.createElement('a');
    link.href = url;
    link.download = 'applicants.csv';
    link.click();

    URL.revokeObjectURL(url);
  }
}
