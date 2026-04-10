import {
  Component,
  Input,
  Output,
  EventEmitter,
  ChangeDetectionStrategy,
  OnChanges,
  SimpleChanges,
  OnDestroy,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, Validators, ReactiveFormsModule, FormGroup, FormArray } from '@angular/forms';
import { Subscription } from 'rxjs';

import {
  AdmissionDraft,
  Gender,
  GuardianRelation,
  AdmissionDocument,
} from '../../models/admission.model';

/* ================= TYPES ================= */

interface ClassOption {
  id: string;
  name: string;
}

interface SectionOption {
  id: string;
  name: string;
  classId: string;
}

interface ExistingGuardian {
  id: string;
  name: string;
  phone: string;
  email?: string;
  linkedStudents: string[];
}
interface ReviewFeeSummary {
  total: number;
  paid: number;
  due: number;
}

type AdmissionStep = 1 | 2 | 3 | 4 | 5 | 6; // ✅ UPDATED

@Component({
  selector: 'admin-admission-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './admission-form.component.html',
  styleUrls: ['./admission-form.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AdmissionFormComponent implements OnChanges, OnDestroy {
  /* ================= INPUT / OUTPUT ================= */

  reviewConfirmed = false;

  @Input() mode: 'ADD' | 'EDIT' = 'ADD';
  @Input() draft?: AdmissionDraft;

  @Output() submitForm = new EventEmitter<AdmissionDraft>();
  @Output() saveDraftEvent = new EventEmitter<AdmissionDraft>();

  /* ================= STATE ================= */

  step: AdmissionStep = 1;
  form: FormGroup;
  private subs: Subscription[] = [];

  guardianSearch = '';
  filteredGuardians: ExistingGuardian[] = [];
  linkedGuardianIds = new Set<string>();

  /* ================= DOCUMENT MASTER ================= */

  documents: AdmissionDocument[] = [
    { type: 'Birth Certificate', required: true },
    { type: 'Previous Marksheet', required: true },
    { type: 'Transfer Certificate' },
    { type: 'Student Aadhaar' },
    { type: 'Guardian Aadhaar' },
    { type: 'Caste Certificate' },
    { type: 'Migration Certificate' },
    { type: 'Student Photo' },
    { type: 'Guardian Photo' },
    { type: 'Medical Certificate' },
    { type: 'Vaccination Card' },
  ];

  /* ================= CLASS / SECTION ================= */

  classes: ClassOption[] = [
    { id: '1', name: 'Class 1' },
    { id: '2', name: 'Class 2' },
    { id: '3', name: 'Class 3' },
    { id: '4', name: 'Class 4' },
    { id: '5', name: 'Class 5' },
  ];

  sections: SectionOption[] = [
    { id: 'A', name: 'Section A', classId: '1' },
    { id: 'B', name: 'Section B', classId: '1' },
    { id: 'A', name: 'Section A', classId: '2' },
    { id: 'B', name: 'Section B', classId: '2' },
    { id: 'A', name: 'Section A', classId: '3' },
  ];

  filteredSections: SectionOption[] = [];

  /* ================= EXISTING GUARDIANS (MOCK API) ================= */

  existingGuardians: ExistingGuardian[] = [
    {
      id: 'g1',
      name: 'Rohit Sharma',
      phone: '9876543210',
      email: 'rohit@gmail.com',
      linkedStudents: ['Aarav Sharma', 'Anaya Sharma'],
    },
    {
      id: 'g2',
      name: 'Sunita Verma',
      phone: '9123456789',
      email: 'sunita@gmail.com',
      linkedStudents: ['Rahul Verma'],
    },
    {
      id: 'g3',
      name: 'Mahesh Gupta',
      phone: '9988776655',
      email: 'mahesh@gmail.com',
      linkedStudents: [],
    },
  ];

  /* ================= CONSTRUCTOR ================= */

  constructor(private fb: FormBuilder) {
    this.form = this.buildForm();

    this.setupAddressSync();
    this.setupPreviousSchoolToggle();
    this.setupClassSectionFilter();

    this.addNewGuardian(); // always at least one guardian
  }

  /* ================= LIFECYCLE ================= */

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['draft'] && this.draft) {
      this.patchDraft(this.draft);
    }
  }

  ngOnDestroy(): void {
    this.subs.forEach((s) => s.unsubscribe());
  }

  /* ================= FORM ================= */

  private buildForm(): FormGroup {
    return this.fb.group({
      /* STUDENT */
      firstName: ['', Validators.required],
      middleName: [''],
      lastName: ['', Validators.required],
      gender: ['MALE' as Gender, Validators.required],
      dob: ['', Validators.required],
      bloodGroup: [''],
      aadhaar: [''],
      religion: [''],
      category: ['GENERAL'],
      nationality: ['Indian'],
      motherTongue: [''],
      medicalNotes: [''],
      hasDisability: [false],

      address: this.fb.group({
        currentAddress: ['', Validators.required],
        city: ['', Validators.required],
        state: ['', Validators.required],
        pincode: ['', Validators.required],
        sameAsPermanent: [true],
        permanentAddress: [''],
        permanentCity: [''],
        permanentState: [''],
        permanentPincode: [''],
      }),

      previousSchool: this.fb.group({
        enabled: [false],
        schoolName: [''],
        board: [''],
        lastClass: [''],
        reason: [''],
      }),

      /* ENROLLMENT */
      academicYear: ['2025-26', Validators.required],
      classId: ['', Validators.required],
      sectionId: ['', Validators.required],
      admissionType: ['NEW', Validators.required],
      admissionDate: [new Date().toISOString().substring(0, 10)],
      admissionNumber: [''],
      rollNumber: [''],
      house: [''],
      medium: ['English'],

      /* GUARDIANS */
      guardians: this.fb.array<FormGroup>([]),

      /* FEES */
      feePlan: ['STANDARD', Validators.required],
      feeCategory: ['NEW'],
      concessionAmount: [''],
      concessionReason: [''],
    });
  }

  /* ================= GUARDIANS ================= */

  get guardiansFormArray(): FormArray<FormGroup> {
    return this.form.get('guardians') as FormArray<FormGroup>;
  }

  private createGuardian(data?: any): FormGroup {
    return this.fb.group({
      guardianId: [data?.guardianId ?? null],
      isExisting: [!!data?.guardianId],

      name: [data?.name ?? '', Validators.required],
      relation: [data?.relation ?? ('FATHER' as GuardianRelation)],
      phone: [data?.phone ?? '', Validators.required],
      email: [data?.email ?? ''],

      isPrimary: [data?.isPrimary ?? false],
      emergencyContact: [data?.emergencyContact ?? false],
      pickupAllowed: [data?.pickupAllowed ?? false],
      feeResponsible: [data?.feeResponsible ?? false],
      academicResponsible: [data?.academicResponsible ?? false],
    });
  }

  addNewGuardian(): void {
    this.guardiansFormArray.push(
      this.createGuardian({
        isPrimary: this.guardiansFormArray.length === 0,
      }),
    );
  }

  onGuardianSearch(term: string): void {
    this.guardianSearch = term;

    if (!term.trim()) {
      this.filteredGuardians = [];
      return;
    }

    this.filteredGuardians = this.existingGuardians.filter(
      (g) =>
        !this.linkedGuardianIds.has(g.id) &&
        (g.name.toLowerCase().includes(term.toLowerCase()) || g.phone.includes(term)),
    );
  }

  linkExistingGuardian(g: ExistingGuardian): void {
    if (this.linkedGuardianIds.has(g.id)) return;

    this.linkedGuardianIds.add(g.id);

    this.guardiansFormArray.push(
      this.createGuardian({
        guardianId: g.id,
        name: g.name,
        phone: g.phone,
        email: g.email,
        isPrimary: this.guardiansFormArray.length === 0,
      }),
    );

    this.guardianSearch = '';
    this.filteredGuardians = [];
  }

  removeGuardian(index: number): void {
    const g = this.guardiansFormArray.at(index).value;
    if (g.guardianId) this.linkedGuardianIds.delete(g.guardianId);
    this.guardiansFormArray.removeAt(index);
  }

  /* ================= ADDRESS SYNC ================= */

  private setupAddressSync(): void {
    const address = this.form.get('address') as FormGroup;

    this.subs.push(
      address.get('sameAsPermanent')!.valueChanges.subscribe((same) => {
        if (same) this.copyCurrentToPermanent();
      }),
    );

    ['currentAddress', 'city', 'state', 'pincode'].forEach((k) => {
      this.subs.push(
        address.get(k)!.valueChanges.subscribe(() => {
          if (address.get('sameAsPermanent')!.value) {
            this.copyCurrentToPermanent();
          }
        }),
      );
    });
  }

  private copyCurrentToPermanent(): void {
    const a = this.form.get('address') as FormGroup;
    a.patchValue(
      {
        permanentAddress: a.value.currentAddress,
        permanentCity: a.value.city,
        permanentState: a.value.state,
        permanentPincode: a.value.pincode,
      },
      { emitEvent: false },
    );
  }

  /* ================= CLASS → SECTION ================= */

  private setupClassSectionFilter(): void {
    const classCtrl = this.form.get('classId');
    const sectionCtrl = this.form.get('sectionId');

    if (!classCtrl || !sectionCtrl) return;

    this.subs.push(
      classCtrl.valueChanges.subscribe((classId) => {
        this.filteredSections = this.sections.filter((s) => s.classId === classId);
        if (!this.filteredSections.find((s) => s.id === sectionCtrl.value)) {
          sectionCtrl.setValue('');
        }
      }),
    );
  }

  /* ================= PREVIOUS SCHOOL ================= */

  private setupPreviousSchoolToggle(): void {
    const ps = this.form.get('previousSchool') as FormGroup;
    this.subs.push(
      ps.get('enabled')!.valueChanges.subscribe((enabled) => {
        if (!enabled) ps.reset({ enabled: false });
      }),
    );
  }

  /* ================= NAV ================= */

  next(): void {
    if (this.step < 6) this.step++;
  }

  back(): void {
    if (this.step > 1) this.step--;
  }

  /* ================= DOC ================= */

  uploadDoc(event: Event, index: number): void {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (file) this.documents[index] = { ...this.documents[index], file };
  }

  /* ================= SUBMIT ================= */

  saveAsDraft(): void {
    this.saveDraftEvent.emit(this.buildPayload('DRAFT'));
  }

  submit(): void {
    // ✅ REVIEW CONFIRMATION ONLY AT STEP 6
    if (this.step === 6 && !this.reviewConfirmed) {
      alert('Please confirm all details before submitting.');
      return;
    }
    this.submitForm.emit(this.buildPayload('SUBMITTED'));
  }

  // ✅ ADD – JUMP BACK FROM REVIEW
  goToStep(step: AdmissionStep): void {
    this.step = step;
  }

  /* ================= PAYLOAD ================= */

  private buildPayload(status: 'DRAFT' | 'SUBMITTED'): AdmissionDraft {
    const v = this.form.getRawValue();

    return {
      student: {
        firstName: v.firstName,
        middleName: v.middleName,
        lastName: v.lastName,
        gender: v.gender,
        dob: v.dob,
        bloodGroup: v.bloodGroup,
        aadhaar: v.aadhaar,
        religion: v.religion,
        category: v.category,
        nationality: v.nationality,
        motherTongue: v.motherTongue,
        address: {
          current: v.address.currentAddress,
          permanent: v.address.sameAsPermanent
            ? v.address.currentAddress
            : v.address.permanentAddress,
          city: v.address.city,
          state: v.address.state,
          pincode: v.address.pincode,
        },
        previousSchool: v.previousSchool.enabled ? v.previousSchool : null,
      },

      enrollment: {
        academicYear: v.academicYear,
        classId: v.classId,
        sectionId: v.sectionId,
        admissionType: v.admissionType,
        admissionDate: v.admissionDate,
        admissionNumber: v.admissionNumber,
        rollNumber: v.rollNumber,
        house: v.house,
        medium: v.medium,
      },

      guardians: v.guardians,
      documents: this.documents,

      fees: {
        plan: v.feePlan,
        category: v.feeCategory,
        concessionAmount: v.concessionAmount,
        concessionReason: v.concessionReason,
        paid: false,
      },

      status,
    };
  }

  /* ================= PATCH ================= */

  private patchDraft(d: AdmissionDraft): void {
    this.form.patchValue({
      ...d.student,
      address: {
        currentAddress: d.student.address.current,
        city: d.student.address.city,
        state: d.student.address.state,
        pincode: d.student.address.pincode,
        sameAsPermanent: d.student.address.current === d.student.address.permanent,
        permanentAddress: d.student.address.permanent,
      },
      ...d.enrollment,
      ...d.fees,
    });

    this.guardiansFormArray.clear();
    this.linkedGuardianIds.clear();

    d.guardians?.forEach((g) => {
      if ((g as any).guardianId) this.linkedGuardianIds.add((g as any).guardianId);
      this.guardiansFormArray.push(this.createGuardian(g));
    });

    this.documents = d.documents?.length ? d.documents : this.documents;
  }
  //============== review fee ============
  reviewFeeSummary: ReviewFeeSummary = {
    total: 24500,
    paid: 0,
    due: 24500,
  };
}
