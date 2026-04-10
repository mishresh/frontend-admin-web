import {
  Component,
  Input,
  Output,
  EventEmitter,
  ChangeDetectionStrategy,
  OnInit,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

import { StaffModel, StaffRole, EmploymentType, DocumentRecord } from '../../../models/staff.model';

type StaffStep = 'PROFILE' | 'EMPLOYMENT' | 'TEACHING' | 'DOCUMENTS' | 'PORTAL' | 'REVIEW';

interface DocSlot {
  key: DocumentRecord['type'];
  label: string;
  required: boolean;
  file?: File | null;
  existingFileName?: string;
}

@Component({
  selector: 'admin-staff-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './staff-form.component.html',
  styleUrls: ['./staff-form.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StaffFormComponent implements OnInit {
  /* ================= INPUT / OUTPUT ================= */

  @Input() mode: 'ADD' | 'EDIT' = 'ADD';
  @Input() staff?: StaffModel;

  @Output() submitForm = new EventEmitter<Partial<StaffModel>>();

  /* ================= STEPPER ================= */

  steps: StaffStep[] = ['PROFILE', 'EMPLOYMENT', 'TEACHING', 'DOCUMENTS', 'PORTAL', 'REVIEW'];
  activeStep: StaffStep = 'PROFILE';

  /* ================= MASTER DATA ================= */

  roles: StaffRole[] = [
    'TEACHER',
    'PRINCIPAL',
    'ADMIN',
    'HR',
    'ACCOUNTANT',
    'SUPPORT',
    'TRANSPORT',
    'LIBRARIAN',
    'COUNSELLOR',
  ];

  employmentTypes: { value: EmploymentType; label: string }[] = [
    { value: 'PERMANENT', label: 'Permanent (Full-Time)' },
    { value: 'CONTRACT', label: 'Contract' },
    { value: 'PART_TIME', label: 'Part-Time' },
    { value: 'TEMPORARY', label: 'Temporary / Visiting' },
  ];

  departments = [
    'Academics',
    'Administration',
    'Finance',
    'Human Resources',
    'Transport',
    'Library',
    'Sports',
    'IT',
    'Counselling',
  ];

  designations = [
    'Principal',
    'Vice Principal',
    'Senior Teacher',
    'Teacher',
    'Assistant Teacher',
    'Accountant',
    'Clerk',
    'Librarian',
    'Coach',
    'Counsellor',
    'Driver',
    'Helper',
  ];

  subjectsMaster = [
    'English',
    'Hindi',
    'Mathematics',
    'Science',
    'Physics',
    'Chemistry',
    'Biology',
    'Social Science',
    'History',
    'Geography',
    'Civics',
    'Economics',
    'Computer Science',
    'Physical Education',
    'Art',
    'Music',
    'Dance',
    'Yoga',
  ];

  /* ================= SUBJECT UI STATE ================= */

  subjectQuery = '';
  filteredSubjects: string[] = [];
  isSubjectDropdownOpen = false;

  /* ================= DOCUMENT SLOTS ================= */

  docSlots: DocSlot[] = [
    { key: 'PHOTO', label: 'Passport Photo', required: true },
    { key: 'AADHAAR', label: 'Aadhaar / Govt ID', required: true },
    { key: 'EDUCATION_CERTIFICATE', label: 'Education Certificate', required: true },
    { key: 'EXPERIENCE_CERTIFICATE', label: 'Experience Certificate', required: false },
    { key: 'CTET_CERTIFICATE', label: 'CTET Certificate', required: false },
    { key: 'PAN', label: 'PAN Card', required: false },
    { key: 'BANK_PROOF', label: 'Bank Proof / Cancelled Cheque', required: false },
  ];

  /* ================= FORM ================= */

  form: FormGroup;

  constructor(private fb: FormBuilder) {
    this.form = this.fb.group({
      firstName: ['', Validators.required],
      lastName: [''],
      gender: [''],
      dateOfBirth: [''],

      primaryMobile: ['', [Validators.required, Validators.pattern(/^[6-9]\d{9}$/)]],
      primaryEmail: ['', Validators.email],

      role: ['TEACHER', Validators.required],
      employmentType: ['PERMANENT', Validators.required],
      department: [''],
      designation: [''],
      dateOfJoining: [''],

      teacherType: [''],
      subjects: [[] as string[]],
      ctetQualified: [false],

      portalAccessEnabled: [true],
      loginMethod: ['OTP'],
    });

    this.filteredSubjects = [...this.subjectsMaster];
  }

  ngOnInit(): void {
    if (this.mode === 'EDIT' && this.staff) {
      this.form.patchValue(this.staff);

      this.staff.documents?.forEach((d) => {
        const slot = this.docSlots.find((s) => s.key === d.type);
        if (slot) {
          slot.existingFileName = d.fileName;
        }
      });
    }
  }

  /* ================= HELPERS ================= */

  isTeacher(): boolean {
    return this.form.get('role')?.value === 'TEACHER';
  }

  previewName(): string {
    const f = this.form.value.firstName || '';
    const l = this.form.value.lastName || '';
    return `${f} ${l}`.trim() || '—';
  }

  /* ================= SUBJECT MULTI SELECT ================= */

  selectedSubjects(): string[] {
    return this.form.get('subjects')!.value || [];
  }

  openSubjectDropdown(): void {
    this.isSubjectDropdownOpen = true;
    this.filteredSubjects = this.subjectsMaster.filter((s) => !this.selectedSubjects().includes(s));
  }

  closeSubjectDropdown(): void {
    // delay so click can register
    setTimeout(() => (this.isSubjectDropdownOpen = false), 150);
  }

  onSubjectQuery(q: string): void {
    this.subjectQuery = q;
    this.isSubjectDropdownOpen = true;

    const ql = q.toLowerCase();
    this.filteredSubjects = this.subjectsMaster.filter(
      (s) => s.toLowerCase().includes(ql) && !this.selectedSubjects().includes(s),
    );
  }

  addSubject(s: string): void {
    this.form.get('subjects')!.setValue([...this.selectedSubjects(), s]);
    this.subjectQuery = '';
    this.isSubjectDropdownOpen = false;
  }

  removeSubject(s: string): void {
    this.form.get('subjects')!.setValue(this.selectedSubjects().filter((x) => x !== s));
  }

  /* ================= DOCUMENTS ================= */

  onFileSelected(key: DocumentRecord['type'], ev: Event): void {
    const input = ev.target as HTMLInputElement;
    if (!input.files?.length) return;
    const slot = this.docSlots.find((d) => d.key === key);
    if (slot) slot.file = input.files[0];
  }

  removeFile(key: DocumentRecord['type']): void {
    const slot = this.docSlots.find((d) => d.key === key);
    if (slot) {
      slot.file = null;
      slot.existingFileName = undefined;
    }
  }

  allRequiredDocsProvided(): boolean {
    return this.docSlots.filter((d) => d.required).every((d) => d.file || d.existingFileName);
  }

  /* ================= NAV ================= */

  next(): void {
    const i = this.steps.indexOf(this.activeStep);
    if (i < this.steps.length - 1) this.activeStep = this.steps[i + 1];
  }

  back(): void {
    const i = this.steps.indexOf(this.activeStep);
    if (i > 0) this.activeStep = this.steps[i - 1];
  }

  goTo(step: StaffStep): void {
    this.activeStep = step;
  }

  /* ================= SUBMIT ================= */

  submit(): void {
    if (this.form.invalid || !this.allRequiredDocsProvided()) {
      this.form.markAllAsTouched();
      this.activeStep = 'DOCUMENTS';
      return;
    }

    if (this.isTeacher() && this.selectedSubjects().length === 0) {
      this.activeStep = 'TEACHING';
      return;
    }

    const documents: DocumentRecord[] = this.docSlots
      .filter((d) => d.file)
      .map((d) => ({
        type: d.key,
        fileName: d.file!.name,
        verified: false,
      }));

    const raw = this.form.getRawValue();

    this.submitForm.emit({
      ...raw,
      displayName: this.previewName(),
      subjects: this.isTeacher() ? raw.subjects : [],
      ctetQualified: this.isTeacher() ? raw.ctetQualified : false,
      documents,
    });
  }
}
