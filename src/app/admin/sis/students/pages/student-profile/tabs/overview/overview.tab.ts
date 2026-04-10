// src/app/admin/sis/students/pages/student-profile/tabs/overview/overview.tab.ts
import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StudentModel } from '../../../../../models/student.model';

@Component({
  standalone: true,
  selector: 'overview-tab',
  imports: [CommonModule],
  templateUrl: './overview.tab.html',
  styleUrls: ['./overview.tab.scss'],
})
export class OverviewTab {
  @Input() student!: StudentModel;
}
