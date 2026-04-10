import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { StaffModel } from '../../../models/staff.model';
import { StaffService } from '../../../services/staff.service';
import { StaffFormComponent } from '../../components/staff-form/staff-form.component';

@Component({
  selector: 'admin-staff-add-page',
  standalone: true,
  imports: [StaffFormComponent],
  template: ` <admin-staff-form mode="ADD" (submitForm)="create($event)" /> `,
})
export class StaffAddPage {
  constructor(
    private staffService: StaffService,
    private router: Router,
  ) {}

  create(payload: Partial<StaffModel>): void {
    this.staffService.create(payload).subscribe(() => {
      this.router.navigate(['/sis/staff']);
    });
  }
}
