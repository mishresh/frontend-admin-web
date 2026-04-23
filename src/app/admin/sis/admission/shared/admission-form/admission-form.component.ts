import {
  Component,
  Input,
  Output,
  EventEmitter,
  ChangeDetectionStrategy,
  OnChanges,
  SimpleChanges,
  OnDestroy,
  OnInit,
  ChangeDetectorRef,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, Validators, ReactiveFormsModule, FormGroup, FormArray } from '@angular/forms';
import { Subscription, debounceTime, distinctUntilChanged, switchMap, of, catchError } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { ClassService } from '../../../services/class.service';
import { GuardiansService } from '../../../services/guardian.service';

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
export class AdmissionFormComponent implements OnInit, OnChanges, OnDestroy {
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
    { type: 'Student Aadhaar', required: true },
    { type: 'Guardian Aadhaar', required: true },
    { type: 'Caste Certificate' },
    { type: 'Migration Certificate' },
    { type: 'Student Photo', required: true },
    { type: 'Guardian Photo', required: true },
    { type: 'Medical Certificate', required: true },
    { type: 'Vaccination Card' },
  ];

  /* ================= CLASS / SECTION ================= */

  classes: ClassOption[] = [];
  sections: SectionOption[] = [];
  filteredSections: SectionOption[] = [];
  
  // Loading states
  loadingClasses = false;
  loadingSections = false;
  classesLoadError: string | null = null;
  sectionsLoadError: string | null = null;

  /* ================= GUARDIANS (API-BASED) ================= */

  guardians: any[] = [];
  loadingGuardians = false;
  guardiansLoadError: string | null = null;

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

  pincodeLookupInProgress = false;
  private localPincodeMap: Record<string, { city: string; state: string }> = {
    '110001': { city: 'New Delhi', state: 'Delhi' },
    '560001': { city: 'Bengaluru', state: 'Karnataka' },
    '400001': { city: 'Mumbai', state: 'Maharashtra' },
    '700001': { city: 'Kolkata', state: 'West Bengal' },
    '600001': { city: 'Chennai', state: 'Tamil Nadu' },
  };

  constructor(
    private fb: FormBuilder, 
    private http: HttpClient,
    private classService: ClassService,
    private guardianService: GuardiansService,
    private cdr: ChangeDetectorRef
  ) {
    this.form = this.buildForm();

    this.setupAddressSync();
    this.setupPreviousSchoolToggle();
    this.setupPincodeLookup();

    this.addNewGuardian(); // always at least one guardian
  }

  /* ================= LIFECYCLE ================= */

  ngOnInit(): void {
    // Load classes on component init
    console.log('🚀 AdmissionFormComponent initialized - loading classes');
    this.loadClasses();
    // Setup class-section filter (API-based)
    this.setupClassSectionFilter();
  }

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
      // Aadhaar: optional but if present must be exactly 12 digits
      aadhaar: ['', Validators.pattern('(^$|^\\d{12}$)')],
      // Religion changed to dropdown in template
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
        // pincode: required and must be exactly 6 digits
        pincode: ['', [Validators.required, Validators.pattern('^\\d{6}$')]],
        sameAsPermanent: [true],
        permanentAddress: [''],
        permanentCity: [''],
        permanentState: [''],
        permanentPincode: ['', Validators.pattern('(^$|^\\d{6}$)')],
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

    // Subscribe to class changes and fetch sections from API
    this.subs.push(
      classCtrl.valueChanges.subscribe((classId) => {
        // Reset section when class changes
        sectionCtrl.setValue('');
        this.filteredSections = [];

        if (!classId) {
          console.log('⚠️ Class ID cleared, resetting sections');
          this.cdr.markForCheck();
          return;
        }

        // Load sections for selected class from API
        this.loadSections(classId);
      })
    );
  }

  /* ================= CLASS / SECTION LOADING (API-Based) ================= */

  /**
   * Load all classes from API on component init
   */
  private loadClasses(): void {
    console.log('📥 Loading classes from API: http://localhost:3000/api/classes');
    console.log('🔌 Calling ClassService.getClassesForAdmission()');
    this.loadingClasses = true;
    this.classesLoadError = null;
    this.classes = [];

    this.subs.push(
      this.classService.getClassesForAdmission().subscribe({
        next: (data: any) => {
          console.log('✅ Classes API Response:', data);
          console.log('📊 Number of classes received:', Array.isArray(data) ? data.length : 'Not an array');
          
          if (!Array.isArray(data)) {
            console.warn('⚠️ Classes response is not an array:', typeof data);
            this.classes = [];
          } else if (data.length === 0) {
            console.warn('⚠️ No classes returned from API');
            this.classes = [];
            this.classesLoadError = 'No classes available';
          } else {
            this.classes = data;
            console.log('✅ Classes populated:', this.classes);
          }
          
          this.loadingClasses = false;
          this.cdr.markForCheck();
          console.log('🔄 Change detection triggered after classes load');
        },
        error: (err: any) => {
          console.error('❌ Failed to load classes API Error:', err);
          console.error('⚠️ Error status:', err?.status);
          console.error('⚠️ Error message:', err?.message);
          console.error('⚠️ Error details:', err?.error);
          
          this.classesLoadError = `Failed to load classes: ${err?.status || 'Unknown error'}. Make sure backend API is running at http://localhost:3000`;
          this.classes = [];
          this.loadingClasses = false;
          this.cdr.markForCheck();
          console.log('🔄 Change detection triggered after error');
        }
      })
    );
  }

  /**
   * Load sections for a specific class from API
   */
  private loadSections(classId: string): void {
    console.log(`📥 Loading sections from API: http://localhost:3000/api/sections?classId=${classId}`);
    console.log(`🔌 Calling ClassService.getSectionsByClassId('${classId}')`);
    this.loadingSections = true;
    this.sectionsLoadError = null;
    this.filteredSections = [];

    this.subs.push(
      this.classService.getSectionsByClassId(classId).subscribe({
        next: (data: any) => {
          console.log(`✅ Sections API Response for classId ${classId}:`, data);
          console.log('📊 Number of sections received:', Array.isArray(data) ? data.length : 'Not an array');
          
          if (!Array.isArray(data)) {
            console.warn('⚠️ Sections response is not an array:', typeof data);
            this.filteredSections = [];
          } else if (data.length === 0) {
            console.warn(`⚠️ No sections returned for classId ${classId}`);
            this.filteredSections = [];
          } else {
            this.filteredSections = data;
            console.log(`✅ Sections populated for class ${classId}:`, this.filteredSections);
          }
          
          this.loadingSections = false;
          this.cdr.markForCheck();
          console.log('🔄 Change detection triggered after sections load');
        },
        error: (err: any) => {
          console.error(`❌ Failed to load sections API Error for classId ${classId}:`, err);
          console.error('⚠️ Error status:', err?.status);
          console.error('⚠️ Error message:', err?.message);
          
          this.sectionsLoadError = `Failed to load sections: ${err?.status || 'Unknown error'}`;
          this.filteredSections = [];
          this.loadingSections = false;
          this.cdr.markForCheck();
          console.log('🔄 Change detection triggered after error');
        }
      })
    );
  }

  /**
   * Load guardians from API on component init
   */
  private loadGuardiansFromAPI(): void {
    console.log('📥 Loading guardians from API...');
    this.loadingGuardians = true;
    this.guardiansLoadError = null;
    this.guardians = [];

    this.subs.push(
      this.guardianService.getGuardiansFromAPI().subscribe({
        next: (data: any) => {
          console.log('✅ Guardians API Response:', data);
          console.log('📊 Number of guardians received:', Array.isArray(data) ? data.length : 'Not an array');
          
          if (!Array.isArray(data)) {
            console.warn('⚠️ Guardians response is not an array:', typeof data);
            this.guardians = [];
          } else if (data.length === 0) {
            console.warn('⚠️ No guardians returned from API');
            this.guardians = [];
            this.guardiansLoadError = 'No guardians available';
          } else {
            this.guardians = data;
            console.log('✅ Guardians populated:', this.guardians);
          }
          
          this.loadingGuardians = false;
          this.cdr.markForCheck();
          console.log('🔄 Change detection triggered after guardians load');
        },
        error: (err: any) => {
          console.error('❌ Failed to load guardians API Error:', err);
          console.error('⚠️ Error status:', err?.status);
          console.error('⚠️ Error message:', err?.message);
          
          this.guardiansLoadError = `Failed to load guardians: ${err?.status || 'Unknown error'}`;
          this.guardians = [];
          this.loadingGuardians = false;
          this.cdr.markForCheck();
          console.log('🔄 Change detection triggered after error');
        }
      })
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

  /* ================= PINCODE LOOKUP ================= */

  private setupPincodeLookup(): void {
    const addr = this.form.get('address') as FormGroup;
    const pCtrl = addr.get('pincode')!;

    this.subs.push(
      pCtrl.valueChanges
        .pipe(debounceTime(350), distinctUntilChanged(), switchMap((v) => {
          const pin = String(v || '').trim();
          if (!/^\d{6}$/.test(pin)) return of(null);

          // check local map first
          const local = this.localPincodeMap[pin];
          if (local) return of({ city: local.city, state: local.state });

          this.pincodeLookupInProgress = true;
          // remote lookup (fallback) - https://api.postalpincode.in/pincode/{pincode}
          return this.http.get<any>(`https://api.postalpincode.in/pincode/${pin}`).pipe(
            switchMap((res: any) => {
              try {
                const entry = Array.isArray(res) && res[0];
                const po = entry?.PostOffice?.[0];
                if (po) return of({ city: po.District, state: po.State });
              } catch (err) {
                /* fallthrough */
              }
              return of(null);
            }),
            catchError(() => of(null)),
          );
        }))
        .subscribe((r) => {
          this.pincodeLookupInProgress = false;

          const cityCtrl = addr.get('city')!;
          const stateCtrl = addr.get('state')!;
          const p = addr.get('pincode')!;

          if (r && r.city && r.state) {
            cityCtrl.setValue(r.city, { emitEvent: false });
            stateCtrl.setValue(r.state, { emitEvent: false });
            // clear any notFound error
            const errors = p.errors;
            if (errors && errors['notFound']) {
              delete errors['notFound'];
              if (Object.keys(errors).length) p.setErrors(errors); else p.setErrors(null);
            }
          } else if (/^\d{6}$/.test(String(p.value))) {
            // pincode format is valid but lookup failed
            p.setErrors({ ...(p.errors || {}), notFound: true });
            cityCtrl.setValue('', { emitEvent: false });
            stateCtrl.setValue('', { emitEvent: false });
          } else {
            // incomplete/invalid pincode - clear any notFound
            const errors = p.errors;
            if (errors && errors['notFound']) {
              delete errors['notFound'];
              if (Object.keys(errors).length) p.setErrors(errors); else p.setErrors(null);
            }
          }
        }),
    );
  }

  onPincodeInput(e: Event) {
    const input = e.target as HTMLInputElement;
    const cleaned = input.value.replace(/\D/g, '').slice(0, 6);
    if (cleaned !== input.value) {
      input.value = cleaned;
    }
    const addr = this.form.get('address') as FormGroup;
    addr.get('pincode')!.setValue(cleaned);
  }

  onAadhaarInput(e: Event) {
    const input = e.target as HTMLInputElement;
    const cleaned = input.value.replace(/\D/g, '').slice(0, 12);
    if (cleaned !== input.value) input.value = cleaned;
    this.form.get('aadhaar')!.setValue(cleaned, { emitEvent: false });
  }

  /* ================= NAV ================= */

  next(): void {
    if (this.step < 6) this.step++;
  }

  back(): void {
    if (this.step > 1) this.step--;
  }

  // Returns whether the Next button should be enabled for the current step
  canNext(): boolean {
    if (this.step < 6) return this.isStepValid(this.step);
    return false;
  }

  private isStepValid(step: AdmissionStep): boolean {
    switch (step) {
      case 1: {
        const addr = this.form.get('address') as FormGroup;
        return !!(
          this.form.get('firstName')?.valid &&
          this.form.get('lastName')?.valid &&
          this.form.get('gender')?.valid &&
          this.form.get('dob')?.valid &&
          addr.get('currentAddress')?.valid &&
          addr.get('city')?.valid &&
          addr.get('state')?.valid &&
          addr.get('pincode')?.valid
        );
      }

      case 2:
        return !!(
          this.form.get('academicYear')?.valid &&
          this.form.get('classId')?.valid &&
          this.form.get('sectionId')?.valid &&
          this.form.get('admissionType')?.valid
        );

      case 3:
        return this.guardiansFormArray.length > 0 && this.guardiansFormArray.valid;

      case 4:
        return this.documents.filter((d) => d.required).every((d) => !!d.file);

      case 5:
        return !!this.form.get('feePlan')?.valid;

      default:
        return true;
    }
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
