import { Component, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Observable, map } from 'rxjs';

import {
  PromotionContext,
  StudentPromotionRow,
  PromotionReviewSummary,
} from '../models/student-promotion.model';

import { StudentPromotionFacade } from '../services/student-promotion.facade';

import { PromotionContextPanelComponent } from '../components/promotion-context-panel/promotion-context-panel.component';
import { PromotionFiltersComponent } from '../components/promotion-filters/promotion-filters.component';
import { PromotionStudentTableComponent } from '../components/promotion-student-table/promotion-student-table.component';
import { PromotionReviewModalComponent } from '../components/promotion-review-modal/promotion-review-modal.component';
import {
  PromotionResultComponent,
  PromotionResultSummary,
} from '../components/promotion-result/promotion-result.component';

@Component({
  standalone: true,
  selector: 'admin-student-promotion',
  imports: [
    CommonModule,
    PromotionContextPanelComponent,
    PromotionFiltersComponent,
    PromotionStudentTableComponent,
    PromotionReviewModalComponent,
    PromotionResultComponent,
  ],
  templateUrl: './student-promotion.page.html',
  styleUrls: ['./student-promotion.page.scss'],
})
export class StudentPromotionPage implements OnDestroy {
  context?: PromotionContext;
  showReview = false;

  rows$: Observable<StudentPromotionRow[]>;
  hasSelection$: Observable<boolean>;

  /** ✅ FINAL result summary shown in confirmation modal */
  resultSummary: PromotionResultSummary | null = null;

  constructor(public facade: StudentPromotionFacade) {
    this.rows$ = this.facade.rows();
    this.hasSelection$ = this.rows$.pipe(map((rows) => rows.some((r) => r.selected)));
  }

  /* ================= CONTEXT ================= */

  load(context: PromotionContext): void {
    this.context = context;
    this.facade.loadStudents(context);
  }

  /* ================= REVIEW FLOW ================= */

  openReview(): void {
    document.body.classList.add('modal-open');
    this.showReview = true;
  }

  closeReview(): void {
    document.body.classList.remove('modal-open');
    this.showReview = false;
  }

  confirm(): void {
    const review = this.facade.review();

    const fromYear = this.context!.academicYear;
    const toYear = this.getNextAcademicYear(fromYear);

    this.resultSummary = {
      promoted: review.toPromote,
      excluded: review.excluded,
      overrides: review.overrides,
      batchId: `PRM-${new Date().getFullYear()}-${Date.now()}`,
      fromYear,
      toYear,
    };

    this.facade.applyPromotion();
    this.closeReview();
  }

  private getNextAcademicYear(current: string): string {
    // Expected format: "2024–25" or "2024-25"
    const match = current.match(/(\d{4})\D+(\d{2})/);

    if (!match) {
      return current; // fallback, should not happen
    }

    const startYear = parseInt(match[1], 10);
    const endYear = startYear + 1;

    return `${startYear + 1}–${endYear + 1}`;
  }

  /* ================= RESULT FLOW ================= */

  closeResult(): void {
    document.body.classList.remove('modal-open');
    this.resultSummary = null;
  }

  downloadReport(): void {
    console.log('Download promotion report');
    // TODO: backend integration
  }

  goToTargetClass(): void {
    console.log('Navigate to promoted class');
    // TODO: router.navigate(...)
  }

  ngOnDestroy(): void {
    document.body.classList.remove('modal-open');
  }
}
