import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { StudentPromotionRow } from '../../models/student-promotion.model';

@Component({
  standalone: true,
  selector: 'promotion-student-table',
  imports: [CommonModule, FormsModule],
  templateUrl: './promotion-student-table.component.html',
  styleUrls: ['./promotion-student-table.component.scss'],
})
export class PromotionStudentTableComponent {
  @Input() rows: StudentPromotionRow[] = [];

  @Output() toggle = new EventEmitter<{ id: string; selected: boolean }>();
  @Output() bulkUpdate = new EventEmitter<{ class: string; section: string }>();
  @Output() exclude = new EventEmitter<void>();

  bulkClass = '';
  bulkSection = '';
}
