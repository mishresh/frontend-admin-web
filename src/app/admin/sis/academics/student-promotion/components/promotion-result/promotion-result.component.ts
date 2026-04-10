import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface PromotionResultSummary {
  promoted: number;
  excluded: number;
  overrides: number;
  batchId: string;
  fromYear: string;
  toYear: string;
}

@Component({
  standalone: true,
  selector: 'promotion-result',
  imports: [CommonModule],
  templateUrl: './promotion-result.component.html',
  styleUrls: ['./promotion-result.component.scss'],
})
export class PromotionResultComponent {
  @Input() summary!: PromotionResultSummary;

  @Output() close = new EventEmitter<void>();
  @Output() download = new EventEmitter<void>();
  @Output() goToTarget = new EventEmitter<void>();
}
