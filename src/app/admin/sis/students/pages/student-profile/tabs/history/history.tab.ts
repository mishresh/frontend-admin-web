// src/app/admin/sis/students/pages/student-profile/tabs/history.tab.ts
import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  StudentModel,
  StudentHistoryEvent,
  StudentHistoryCategory,
} from '../../../../../models/student.model';

@Component({
  standalone: true,
  selector: 'history-tab',
  imports: [CommonModule],
  templateUrl: './history.tab.html',
  styleUrls: ['./history.tab.scss'],
})
export class HistoryTab {
  @Input() student!: StudentModel;

  trackById(_: number, e: StudentHistoryEvent) {
    return e.id;
  }

  icon(category: StudentHistoryCategory): string {
    switch (category) {
      case 'ADMISSION':
        return '🎓';
      case 'GUARDIAN':
        return '👨‍👩‍👧';
      case 'FEES':
        return '💰';
      case 'DOCUMENT':
        return '📄';
      case 'ATTENDANCE':
        return '📊';
      case 'STATUS':
        return '🔁';
      default:
        return '✏️';
    }
  }
}
