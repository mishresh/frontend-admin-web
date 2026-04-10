import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  standalone: true,
  selector: 'promotion-filters',
  imports: [CommonModule, FormsModule],
  templateUrl: './promotion-filters.component.html',
  styleUrls: ['./promotion-filters.component.scss'],
})
export class PromotionFiltersComponent {
  @Output() changed = new EventEmitter<any>();

  filters = {
    q: '',
    status: '',
    gender: '',
    fee: '',
    result: '',
  };

  emit() {
    this.changed.emit({ ...this.filters });
  }

  reset() {
    this.filters = {
      q: '',
      status: '',
      gender: '',
      fee: '',
      result: '',
    };
    this.emit();
  }
}
