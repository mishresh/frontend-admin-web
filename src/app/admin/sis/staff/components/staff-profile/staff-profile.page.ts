import {
  Component,
  Input,
  Output,
  EventEmitter,
  ChangeDetectionStrategy,
  OnInit,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';

import { StaffService } from '../../../services/staff.service';
import { StaffModel } from '../../../models/staff.model';
import { AssignClassDialog } from '../../assign-class/assign-class.dialog';

@Component({
  selector: 'app-staff-profile',
  standalone: true,
  imports: [CommonModule, AssignClassDialog],
  templateUrl: './staff-profile.page.html',
  styleUrls: ['./staff-profile.page.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StaffProfilePage implements OnInit {
  @Input() staffId!: string;
  @Output() close = new EventEmitter<void>();

  staff$!: Observable<StaffModel | undefined>;

  /** Assign Class Modal State */
  showAssign = false;
  selectedStaff!: StaffModel;

  constructor(
    private service: StaffService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.staff$ = this.service.getById(this.staffId);
  }

  /* ================= COMMON ================= */

  doClose(): void {
    this.close.emit();
  }

  isTeacher(staff: StaffModel): boolean {
    return staff.role === 'TEACHER';
  }

  /* ================= EDIT STAFF ================= */

  // editStaff(id: string): void {
  //   this.close.emit();
  //   this.router.navigate(['/sis/staff', id, 'edit']);
  // }
  /* ================= EDIT STAFF ================= */

  editStaff(id: string): void {
    this.close.emit();
    this.router.navigate(['/sis/staff', id, 'edit']);
  }

  /* ================= ASSIGN CLASS ================= */

  openAssign(staff: StaffModel): void {
    this.selectedStaff = staff;
    this.showAssign = true;
  }

  closeAssign(): void {
    this.showAssign = false;
  }
}
