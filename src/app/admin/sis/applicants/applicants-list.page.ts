// src/app/admin/sis/applicants/pages/applicants-list/applicants-list.page.ts

import { Component, ChangeDetectionStrategy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { BehaviorSubject, combineLatest, map, Observable } from 'rxjs';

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
  private allApplicants$ = new BehaviorSubject<ApplicantModel[]>([]);
  private academicYear$ = new BehaviorSubject<string>('2025-26');
  private class$ = new BehaviorSubject<string>('ALL');
  private status$ = new BehaviorSubject<ApplicantStatus | 'ALL'>('ALL');
  private search$ = new BehaviorSubject<string>('');

  readonly view$: Observable<ApplicantModel[]> = combineLatest([
    this.allApplicants$,
    this.academicYear$,
    this.class$,
    this.status$,
    this.search$,
  ]).pipe(
    map(([list, ay, cls, status, search]) => {
      let data = list.filter((a) => a.academicYear === ay);

      if (cls !== 'ALL') {
        data = data.filter((a) => a.appliedClass === cls);
      }

      if (status !== 'ALL') {
        data = data.filter((a) => a.status === status);
      }

      if (search) {
        const q = search.toLowerCase();
        data = data.filter(
          (a) =>
            a.studentName.toLowerCase().includes(q) ||
            a.guardianName.toLowerCase().includes(q) ||
            a.mobile.includes(q) ||
            a.applicantNo.toLowerCase().includes(q),
        );
      }

      return data;
    }),
  );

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
      case 'SUBMITTED':
        return 'Submitted • Docs Pending';
      case 'VERIFIED':
        return 'Verified • Awaiting Approval';
      case 'APPROVED':
        return 'Approved • Ready to Enroll';
      case 'REJECTED':
        return 'Rejected';
      default:
        return a.status;
    }
  }

  hasPhoto(a: ApplicantModel): boolean {
    return a.documents?.some(
      (d) => d.type === 'Student Photo' && d.uploaded && d.status === 'VERIFIED',
    );
  }

  constructor(private service: ApplicantService) {}

  ngOnInit(): void {
    this.service.list().subscribe((data: ApplicantModel[]) => {
      this.allApplicants$.next(data);
    });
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
