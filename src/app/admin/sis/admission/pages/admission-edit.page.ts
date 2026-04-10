import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AdmissionDraft } from '../models/admission.model';
import { AdmissionService } from '../services/admission.service';
import { AdmissionFormComponent } from '../shared/admission-form/admission-form.component';

@Component({
  selector: 'admin-admission-edit-page',
  standalone: true,
  imports: [CommonModule, AdmissionFormComponent],
  template: `
    <admin-admission-form mode="EDIT" [draft]="draft" (submitForm)="onUpdate($event)" />
  `,
})
export class AdmissionEditPage implements OnInit {
  draft!: AdmissionDraft;

  constructor(
    private route: ActivatedRoute,
    private service: AdmissionService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id')!;
    // TODO: load draft
    // this.service.getAdmissionById(id).subscribe(d => this.draft = d);
  }

  onUpdate(payload: AdmissionDraft): void {
    this.service.updateAdmission(payload).subscribe(() => {
      this.router.navigate(['/sis/students']);
    });
  }
}
