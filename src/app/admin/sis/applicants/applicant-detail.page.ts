// src/app/admin/sis/applicants/pages/applicant-detail/applicant-detail.page.ts

import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

import { ApplicantService } from '../services/applicant.service';
import { ApplicantModel } from '../models/applicant.model';

@Component({
  selector: 'admin-applicant-detail-page',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './applicant-detail.page.html',
  styleUrls: ['./applicant-detail.page.scss'],
})
export class ApplicantDetailPage implements OnInit {
  applicant: ApplicantModel | null = null;
  loading = true;
  errorMessage: string | null = null;
  remarks = '';
  private applicantId: string | null = null;

  constructor(
    private route: ActivatedRoute,
    private service: ApplicantService,
    private router: Router,
    private cdr: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe((params) => {
      this.applicantId = params.get('id');
      console.log('Route param ID:', this.applicantId);
      
      if (!this.applicantId) {
        this.errorMessage = 'Invalid applicant id.';
        this.loading = false;
        this.cdr.detectChanges();
        return;
      }

      this.fetchApplicant();
    });
  }

  private fetchApplicant(): void {
    if (!this.applicantId) return;

    this.loading = true;
    this.errorMessage = null;
    this.applicant = null;
    console.log('Fetching applicant with ID:', this.applicantId);

    this.service.getApplicantById(this.applicantId).subscribe({
      next: (data) => {
        console.log('✅ API RESPONSE RECEIVED:', data);
        this.applicant = data;
        this.loading = false;
        this.errorMessage = null;
        console.log('✅ State updated - loading:', this.loading, 'applicant:', this.applicant);
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('❌ API ERROR:', err);
        this.applicant = null;
        this.loading = false;
        this.errorMessage = 'Unable to load applicant details. Please try again later.';
        this.cdr.detectChanges();
      },
    });
  }

  canApprove(): boolean {
    if (!this.applicant) return false;
    return (
      this.applicant.status === 'VERIFIED' &&
      this.applicant.documents.every((d) => !d.required || d.status === 'VERIFIED') &&
      this.remarks.trim().length > 0
    );
  }

  approve(): void {
    if (!this.applicant || !this.canApprove()) return;

    this.service.updateStatus(this.applicant.id, 'APPROVED', this.remarks).subscribe(() => {
      this.router.navigate(['/sis/students']);
    });
  }

  reject(): void {
    if (!this.applicant || !this.remarks.trim()) return;

    this.service.updateStatus(this.applicant.id, 'REJECTED', this.remarks).subscribe(() => {
      this.router.navigate(['/sis/applicants']);
    });
  }

  docCompletionText(): string {
    if (!this.applicant) return '0 / 0 verified';
    const total = this.applicant.documents.length;
    const verified = this.applicant.documents.filter(
      (d) => !d.required || d.status === 'VERIFIED',
    ).length;
    return `${verified} / ${total} verified`;
  }

  statusClass(): string {
    if (!this.applicant) return '';
    switch (this.applicant.status) {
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

  completedDocs(): number {
    if (!this.applicant) return 0;
    return (
      this.applicant.documents?.filter((d) => d.uploaded && d.status === 'VERIFIED').length ?? 0
    );
  }

  totalDocs(): number {
    return this.applicant?.documents?.length ?? 0;
  }

  docStatusClass(): string {
    const done = this.completedDocs();
    const total = this.totalDocs();

    if (!total) return 'missing';
    if (done === total) return 'complete';
    if (done > 0) return 'partial';
    return 'missing';
  }

  hasPhoto(): boolean {
    if (!this.applicant) return false;
    return this.applicant.documents?.some(
      (d) => d.type === 'Student Photo' && d.uploaded && d.status === 'VERIFIED',
    ) ?? false;
  }

  statusLabel(): string {
    if (!this.applicant) return 'Unknown';
    switch (this.applicant.status) {
      case 'DRAFT':
        return 'Draft';
      case 'SUBMITTED':
        return 'Submitted - Docs Pending';
      case 'VERIFIED':
        return 'Verified - Awaiting Approval';
      case 'APPROVED':
        return 'Approved - Ready to Enroll';
      default:
        return this.applicant.status;
    }
  }
}
