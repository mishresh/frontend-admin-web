import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'student-filters',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="filters">
      <input placeholder="Search name / admission no" (input)="emit()" />
      <select (change)="emit()">
        <option value="">All Classes</option>
        <option>5</option>
        <option>6</option>
      </select>
      <select (change)="emit()">
        <option value="">All Status</option>
        <option>ACTIVE</option>
        <option>INACTIVE</option>
      </select>
    </div>
  `,
  styles: [
    `
      .filters {
        display: flex;
        gap: 1rem;
      }
      input,
      select {
        padding: 0.5rem;
        border-radius: 8px;
      }
    `,
  ],
})
export class StudentFiltersComponent {
  @Output() filterChange = new EventEmitter<any>();

  emit() {
    this.filterChange.emit({});
  }
}
