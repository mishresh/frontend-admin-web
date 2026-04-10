// src/app/admin/sis/students/pages/student-profile/tabs/attendance.tab.ts
import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StudentModel } from '../../../../../models/student.model';

@Component({
  standalone: true,
  selector: 'attendance-tab',
  imports: [CommonModule],
  templateUrl: './attendance.tab.html',
  styleUrls: ['./attendance.tab.scss'],
})
export class AttendanceTab {
  @Input() student!: StudentModel;

  get attendance() {
    return this.student.attendance;
  }

  percent(v?: number): string {
    return typeof v === 'number' ? `${v}%` : '-';
  }
}
