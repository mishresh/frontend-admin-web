// src/app/admin/sis/applicants/pages/applicant-detail/applicant-detail.page.ts

import { Component, ChangeDetectionStrategy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { BehaviorSubject } from 'rxjs';

import { ApplicantService } from '../services/applicant.service';
import { ApplicantModel } from '../models/applicant.model';

@Component({
  selector: 'admin-applicant-detail-page',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './applicant-detail.page.html',
  styleUrls: ['./applicant-detail.page.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ApplicantDetailPage implements OnInit {
  applicant$ = new BehaviorSubject<ApplicantModel | null>(null);
  remarks = '';

  constructor(
    private route: ActivatedRoute,
    private service: ApplicantService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id')!;
    this.service.getById(id).subscribe((a) => {
      if (a) this.applicant$.next(a);
    });
  }

  canApprove(a: ApplicantModel): boolean {
    return (
      a.status === 'VERIFIED' &&
      a.documents.every((d) => !d.required || d.status === 'VERIFIED') &&
      this.remarks.trim().length > 0
    );
  }

  approve(a: ApplicantModel) {
    if (!this.canApprove(a)) return;

    this.service.updateStatus(a.id, 'APPROVED', this.remarks).subscribe(() => {
      this.router.navigate(['/sis/students']);
    });
  }

  reject(a: ApplicantModel) {
    if (!this.remarks.trim()) return;

    this.service.updateStatus(a.id, 'REJECTED', this.remarks).subscribe(() => {
      this.router.navigate(['/sis/applicants']);
    });
  }

  docCompletionText(a: ApplicantModel): string {
    const total = a.documents.length;
    const verified = a.documents.filter((d) => !d.required || d.status === 'VERIFIED').length;
    return `${verified} / ${total} verified`;
  }
}
