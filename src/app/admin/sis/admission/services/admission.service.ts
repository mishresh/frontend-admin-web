import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { AdmissionDraft } from '../models/admission.model';
import { Observable, throwError } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';

export interface ReviewFeeSummary {
  total: number;
  due: number;
  paid: number;
}

@Injectable({ providedIn: 'root' })
export class AdmissionService {
  private readonly API_BASE = 'http://localhost:3000/api';
  private readonly TENANT_ID = '2dfdeb6b-fa9b-4cf3-9eee-823e8683ada9';

  constructor(private http: HttpClient) {}

  saveDraft(draft: AdmissionDraft): Observable<any> {
    console.log('💾 Saving draft:', draft);
    
    return this.http.post(`${this.API_BASE}/admissions/draft`, {
      ...draft,
      tenantId: this.TENANT_ID,
    }).pipe(
      tap((res) => console.log('✅ Draft saved successfully:', res)),
      catchError((err) => {
        console.error('❌ Failed to save draft:', err);
        return throwError(() => err);
      }),
    );
  }

  submitAdmission(draft: AdmissionDraft): Observable<any> {
    console.log('📤 Submitting admission:', draft);

    // Transform nested payload to flat structure expected by backend
    const payload = this.mapToApplicantPayload(draft);
    console.log('📋 Transformed payload for /api/applicants:', payload);

    return this.http.post(`${this.API_BASE}/applicants`, payload).pipe(
      tap((res) => {
        console.log('✅ Applicant created successfully:', res);
      }),
      catchError((err) => {
        console.error('❌ Failed to submit applicant:', err);
        console.error('❌ Error details:', err.error);
        return throwError(() => err);
      }),
    );
  }

  /**
   * Transform nested AdmissionDraft to flat payload expected by /api/applicants
   */
  private mapToApplicantPayload(draft: AdmissionDraft): any {
    // Helper function to capitalize first letter
    const capitalize = (str: string): string => {
      if (!str) return str;
      return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
    };

    // Transform enums to match backend expectations
    const genderMap: Record<string, string> = {
      'MALE': 'Male',
      'FEMALE': 'Female',
      'OTHER': 'Other'
    };

    const categoryMap: Record<string, string> = {
      'GENERAL': 'General',
      'OBC': 'OBC',
      'SC': 'SC',
      'ST': 'ST'
    };

    const religionMap: Record<string, string> = {
      'HINDU': 'Hindu',
      'MUSLIM': 'Muslim',
      'CHRISTIAN': 'Christian',
      'SIKH': 'Sikh',
      'JAIN': 'Jain',
      'BUDDHIST': 'Buddhist',
      'OTHER': 'Other'
    };

    // Map documents from array to object with file names
    const mapDocuments = (docs: any[]): any => {

  type DocumentPayload = {
    birthCertificate: string | null;
    aadhaarCard: string | null;
    photo: string | null;
  };

  const result: DocumentPayload = {
    birthCertificate: null,
    aadhaarCard: null,
    photo: null
  };

  if (docs) {
    docs.forEach(doc => {
      if (doc.type === 'Birth Certificate' && doc.file) {
        result.birthCertificate = doc.file.name;
      } else if (doc.type === 'Student Aadhaar' && doc.file) {
        result.aadhaarCard = doc.file.name;
      } else if (doc.type === 'Student Photo' && doc.file) {
        result.photo = doc.file.name;
      }
    });
  }

  return result;
};

    // Generate admission number if not provided
    const admissionNo = draft.enrollment.admissionNumber || `ADM-${Date.now().toString().slice(-6)}`;

    // Get primary guardian ID (must be UUID from existing guardian)
    const primaryGuardian = draft.guardians?.find(g => g.isPrimary) || draft.guardians?.[0];
    const guardianId = primaryGuardian?.guardianId; // This should be a UUID from DB

    console.log('🔍 Guardian selection debug:');
    console.log('  - All guardians in draft:', draft.guardians);
    console.log('  - Primary guardian:', primaryGuardian);
    console.log('  - Guardian ID to be sent:', guardianId);
    
    if (!guardianId) {
      console.warn('⚠️ WARNING: No guardian_id found! This will cause 500 error.');
    }

    const payload = {
      // Required fields
      firstName: draft.student.firstName,
      lastName: draft.student.lastName,
      class_id: draft.enrollment.classId, // Should be UUID from backend
      section_id: draft.enrollment.sectionId, // Should be UUID from backend
      tenantId: this.TENANT_ID,

      // Optional fields
      middleName: draft.student.middleName || '',
      dob: draft.student.dob,
      gender: genderMap[draft.student.gender] || capitalize(draft.student.gender),
      category: categoryMap[draft.student.category || 'GENERAL'] || capitalize(draft.student.category || 'GENERAL'),
      religion: religionMap[draft.student.religion || ''] || capitalize(draft.student.religion || ''),
      address: draft.student.address?.current || '', // Flatten to string
      guardian_id: guardianId, // Must be UUID from existing guardian
      admissionNo: admissionNo,

      // Documents as object with file names
      documents: mapDocuments(draft.documents || [])
    };

    console.log('📤 Guardian ID being sent in payload:', payload.guardian_id);
    return payload;
  }

  updateAdmission(draft: AdmissionDraft): Observable<any> {
    console.log('✏️ Updating admission:', draft);
    
    const payload = {
      student: draft.student,
      enrollment: draft.enrollment,
      guardians: draft.guardians,
      documents: draft.documents,
      fees: draft.fees,
      status: draft.status,
      tenantId: this.TENANT_ID,
    };

    // Note: Backend should provide an ID or use a query parameter
    return this.http.put(`${this.API_BASE}/admissions`, payload).pipe(
      tap((res) => console.log('✅ Admission updated successfully:', res)),
      catchError((err) => {
        console.error('❌ Failed to update admission:', err);
        return throwError(() => err);
      }),
    );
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
