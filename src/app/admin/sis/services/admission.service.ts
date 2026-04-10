import { Injectable } from '@angular/core';
import { AdmissionDraft } from '../models/admission.model';
import { Observable, of } from 'rxjs';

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
}
