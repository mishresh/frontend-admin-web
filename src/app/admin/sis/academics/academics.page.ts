import { Component, ChangeDetectionStrategy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';

import { StaffService } from '../services/staff.service';
import { StaffModel } from '../models/staff.model';
import { AcademicYearRolloverDialog } from './academic-year-rollover/academic-year-rollover.dialog';

@Component({
  standalone: true,
  selector: 'admin-academics-page',
  imports: [CommonModule, AcademicYearRolloverDialog],
  templateUrl: './academics.page.html',
  styleUrls: ['./academics.page.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AcademicsPage implements OnInit {
  showRollover = false;
  staff$!: Observable<StaffModel[]>;

  constructor(
    private staffService: StaffService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.staff$ = this.staffService.list();
  }

  goToStudentPromotion(): void {
    this.router.navigate(['/sis/academics/student-promotion']);
  }

  goToStaffReassignment(): void {
    this.router.navigate(['/sis/staff']);
  }

  onRolloverCompleted(): void {
    this.showRollover = false;
    // later: refresh academic year context
  }
}
