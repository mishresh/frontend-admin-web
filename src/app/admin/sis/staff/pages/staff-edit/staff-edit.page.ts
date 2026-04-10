import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { StaffModel } from '../../../models/staff.model';
import { StaffService } from '../../../services/staff.service';
import { StaffFormComponent } from '../../components/staff-form/staff-form.component';

@Component({
  selector: 'admin-staff-edit-page',
  standalone: true,
  imports: [StaffFormComponent],
  template: ` <admin-staff-form mode="EDIT" [staff]="staff" (submitForm)="update($event)" /> `,
})
export class StaffEditPage implements OnInit {
  staff!: StaffModel;

  constructor(
    private route: ActivatedRoute,
    private staffService: StaffService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id')!;

    this.staffService.getById(id).subscribe((s) => {
      if (!s) {
        this.router.navigate(['/sis/staff']);
        return;
      }
      this.staff = s;
    });
  }

  update(payload: Partial<StaffModel>): void {
    this.staffService.update(this.staff.id, payload).subscribe(() => {
      this.router.navigate(['/sis/staff', this.staff.id]);
    });
  }
}
