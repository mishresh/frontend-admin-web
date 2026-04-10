import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AdmissionDraft } from '../models/admission.model';
import { AdmissionService } from '../services/admission.service';
import { AdmissionFormComponent } from '../shared/admission-form/admission-form.component';

@Component({
  selector: 'admin-admission-add-page',
  standalone: true,
  imports: [CommonModule, AdmissionFormComponent],
  template: `
    <admin-admission-form
      mode="ADD"
      (submitForm)="onSubmit($event)"
      (saveDraftEvent)="onSaveDraft($event)"
    />
  `,
})
export class AdmissionAddPage {
  constructor(
    private service: AdmissionService,
    private router: Router,
  ) {}

  onSubmit(payload: AdmissionDraft): void {
    this.service.submitAdmission(payload).subscribe(() => {
      this.router.navigate(['/sis/students']);
    });
  }

  onSaveDraft(payload: AdmissionDraft): void {
    this.service.saveDraft(payload).subscribe();
  }
}
