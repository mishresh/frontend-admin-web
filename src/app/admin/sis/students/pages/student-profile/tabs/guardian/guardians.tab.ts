// src/app/admin/sis/students/pages/student-profile/tabs/guardian/guardians.tab.ts
import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StudentModel } from '../../../../../models/student.model';

@Component({
  standalone: true,
  selector: 'guardians-tab',
  imports: [CommonModule],
  templateUrl: './guardians.tab.html',
  styleUrls: ['./guardians.tab.scss'],
})
export class GuardiansTab {
  @Input() student!: StudentModel;
}
