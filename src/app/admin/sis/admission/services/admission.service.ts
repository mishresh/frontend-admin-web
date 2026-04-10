import { Injectable } from '@angular/core';
import { AdmissionDraft } from '../models/admission.model';
import { Observable, of } from 'rxjs';

export interface ReviewFeeSummary {
  total: number;
  due: number;
  paid: number;
}

@Injectable({ providedIn: 'root' })
export class AdmissionService {
  saveDraft(draft: AdmissionDraft): Observable<boolean> {
    console.log('Saving draft', draft);
    return of(true);
  }

  submitAdmission(draft: AdmissionDraft): Observable<boolean> {
    console.log('Submitting admission', draft);
    return of(true);
  }

  updateAdmission(draft: AdmissionDraft): Observable<boolean> {
    console.log('Updating admission', draft);
    return of(true);
  }

  /**
   * Dummy summary used ONLY for Review UI
   * (Later replace with real fee calculation API)
   */
  getReviewFeeSummary(): ReviewFeeSummary {
    return {
      total: 24500,
      due: 24500,
      paid: 0,
    };
  }
}
