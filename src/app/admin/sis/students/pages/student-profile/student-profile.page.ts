// src/app/admin/sis/students/pages/student-profile/student-profile.page.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { StudentService } from '../../../services/student.service';
import { StudentModel } from '../../../models/student.model';

import { OverviewTab } from './tabs/overview/overview.tab';
import { GuardiansTab } from './tabs/guardian/guardians.tab';
import { DocumentsTab } from './tabs/documents/documents.tab';
import { FeesTab } from './tabs/fees/fees.tab';
import { AttendanceTab } from './tabs/attendance/attendance.tab';
import { HistoryTab } from './tabs/history/history.tab';

@Component({
  standalone: true,
  selector: 'student-profile-page',
  imports: [
    CommonModule,
    OverviewTab,
    GuardiansTab,
    DocumentsTab,
    FeesTab,
    AttendanceTab,
    HistoryTab,
  ],
  templateUrl: './student-profile.page.html',
  styleUrls: ['./student-profile.page.scss'],
})
export class StudentProfilePage implements OnInit {
  student?: StudentModel;
  loading = false;
  errorMessage: string | null = null;

  tab: 'overview' | 'guardians' | 'documents' | 'fees' | 'attendance' | 'history' = 'overview';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private studentService: StudentService,
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (!id) {
      this.errorMessage = 'Invalid student id.';
      return;
    }

    this.loading = true;
    this.studentService.getStudentById(id).subscribe({
      next: (student) => {
        this.student = student;
        this.loading = false;
      },
      error: () => {
        this.errorMessage = 'Unable to load student details. Please try again later.';
        this.loading = false;
      },
    });
  }

  setTab(tab: typeof this.tab) {
    this.tab = tab;
  }

  /* ================= ACTIONS ================= */

  onEdit(): void {
    if (!this.student) return;
    this.router.navigate(['/sis/students', this.student.id, 'edit']);
  }

  onChangeStatus(): void {
    if (!this.student) return;

    const nextStatus = this.student.status === 'ACTIVE' ? 'INACTIVE' : 'ACTIVE';

    this.student = {
      ...this.student,
      status: nextStatus,
    };

    this.studentService.updateStatus(this.student.id, nextStatus);
  }
}
