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
    <div class="page-wrapper">
      <admin-admission-form
        mode="ADD"
        (submitForm)="onSubmit($event)"
        (saveDraftEvent)="onSaveDraft($event)"
      />

      <!-- LOADING SPINNER -->
      <div class="loading-overlay" *ngIf="isSubmitting">
        <div class="spinner"></div>
        <p>Submitting admission...</p>
      </div>

      <!-- ERROR MESSAGE -->
      <div class="error-banner" *ngIf="errorMessage">
        <p>{{ errorMessage }}</p>
        <button (click)="clearError()">Dismiss</button>
      </div>
    </div>
  `,
  styles: [`
    .page-wrapper {
      position: relative;
    }

    .loading-overlay {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: rgba(0, 0, 0, 0.3);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      z-index: 1000;
    }

    .spinner {
      border: 4px solid #f3f3f3;
      border-top: 4px solid #3498db;
      border-radius: 50%;
      width: 40px;
      height: 40px;
      animation: spin 1s linear infinite;
    }

    @keyframes spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }

    .loading-overlay p {
      margin-top: 16px;
      color: #333;
      font-weight: 500;
    }

    .error-banner {
      position: fixed;
      top: 20px;
      right: 20px;
      background: #fee;
      border: 1px solid #fcc;
      color: #c33;
      padding: 16px;
      border-radius: 4px;
      max-width: 400px;
      z-index: 999;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .error-banner button {
      background: transparent;
      border: none;
      color: #c33;
      cursor: pointer;
      font-weight: bold;
    }
  `],
})
export class AdmissionAddPage {
  isSubmitting = false;
  errorMessage: string | null = null;

  constructor(
    private service: AdmissionService,
    private router: Router,
  ) {}

  onSubmit(payload: AdmissionDraft): void {
    console.log('📋 Submit form called with payload:', payload);

    this.isSubmitting = true;
    this.errorMessage = null;

    this.service.submitAdmission(payload).subscribe({
      next: (response) => {
        console.log('✅ Admission submitted successfully:', response);
        this.isSubmitting = false;

        // Navigate to students page on success
        this.router.navigate(['/sis/students']).then((success) => {
          if (success) {
            console.log('✅ Navigation to /sis/students succeeded');
          } else {
            console.error('❌ Navigation to /sis/students failed');
          }
        });
      },
      error: (err) => {
        console.error('❌ Failed to submit admission:', err);
        this.isSubmitting = false;
        this.errorMessage = `Failed to submit admission: ${
          err?.error?.message || err?.statusText || 'Unknown error'
        }`;
      },
    });
  }

  onSaveDraft(payload: AdmissionDraft): void {
    console.log('💾 Save draft called with payload:', payload);

    this.service.saveDraft(payload).subscribe({
      next: (response) => {
        console.log('✅ Draft saved successfully:', response);
      },
      error: (err) => {
        console.error('❌ Failed to save draft:', err);
        this.errorMessage = `Failed to save draft: ${
          err?.error?.message || err?.statusText || 'Unknown error'
        }`;
      },
    });
  }

  clearError(): void {
    this.errorMessage = null;
  }
}
