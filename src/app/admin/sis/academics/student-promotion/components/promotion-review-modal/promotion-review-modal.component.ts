import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PromotionReviewSummary, PromotionContext } from '../../models/student-promotion.model';

@Component({
  standalone: true,
  selector: 'promotion-review-modal',
  imports: [CommonModule],
  templateUrl: './promotion-review-modal.component.html',
  styleUrls: ['./promotion-review-modal.component.scss'],
})
export class PromotionReviewModalComponent {
  @Input() summary!: PromotionReviewSummary;
  @Input() context!: PromotionContext;

  @Output() cancel = new EventEmitter<void>();
  @Output() confirm = new EventEmitter<void>();
}
