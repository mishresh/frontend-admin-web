import { Component, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

import { FeeService } from '../../services/fee.service';
import { FeeStructure } from '../../models/fee-structure.model';

@Component({
  selector: 'app-fee-structure-editor-page',
  templateUrl: './fee-structure-editor.page.html',
  styleUrls: ['./fee-structure-editor.page.scss'],
})
export class FeeStructureEditorPage implements OnInit {
  /* =====================================================
     STATE
     ===================================================== */

  form!: FormGroup;

  /** Whether page is in edit mode (existing structure) */
  editMode = false;

  /** Current lifecycle status of the fee structure */
  currentStatus: 'DRAFT' | 'ACTIVE' | 'ARCHIVED' = 'DRAFT';

  /** Dropdown data */
  academicYears = ['2024-25', '2025-26', '2026-27'];
  classes = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'];

  /** UI flags */
  showInvoicePreview = false;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private feeService: FeeService,
  ) {}

  /* =====================================================
     INIT
     ===================================================== */

  ngOnInit(): void {
    this.buildForm();

    const id = this.route.snapshot.paramMap.get('id');

    if (id) {
      // Existing fee structure → edit mode
      this.editMode = true;
      this.loadStructure(id);
    } else {
      // New fee structure → preload example components
      this.initComponents();
    }
  }

  /* =====================================================
     FORM BUILDING
     ===================================================== */

  /**
   * Builds the reactive form structure
   * Mirrors backend FeeStructure model
   */
  private buildForm(): void {
    this.form = this.fb.group({
      /* Identity */
      name: ['', Validators.required],
      academicYear: ['', Validators.required],

      /* Meta */
      structureType: ['ANNUAL', Validators.required],
      effectiveFrom: ['', Validators.required],

      /* Scope */
      applicableClasses: [[], Validators.required],

      /* Core fee definition */
      components: this.fb.array([], Validators.required),

      /* Installments */
      installmentsEnabled: [false],
      installments: this.fb.array([]),

      /* Late fee */
      lateFeeEnabled: [false],
      lateFee: this.fb.group({
        graceDays: [0],
        penaltyType: ['FIXED'],
        penaltyValue: [0],
      }),

      /* Concessions */
      concessions: this.fb.group({
        siblingDiscount: [0],
        staffChildDiscount: [0],
      }),

      /* Internal notes (admin only) */
      internalNotes: [''],
    });
  }

  /* =====================================================
     DEFAULT COMPONENTS (NEW STRUCTURE UX)
     ===================================================== */

  /**
   * Preloads example fee components for NEW structures.
   * This improves UX and avoids a blank state.
   */
  private initComponents(): void {
    if (this.components.length > 0) return;

    this.addComponent({
      code: 'TUI',
      name: 'Tuition Fee',
      amount: 0,
      mandatory: true,
    });

    this.addComponent({
      code: 'ADM',
      name: 'Admission Fee',
      amount: 0,
      mandatory: true,
    });
  }

  /* =====================================================
     LOAD EXISTING STRUCTURE
     ===================================================== */

  /**
   * Loads fee structure from service and hydrates form
   */
  private loadStructure(id: string): void {
    this.feeService.getById(id).subscribe((fs) => {
      if (!fs) return;

      this.currentStatus = fs.status;

      // Patch scalar values
      this.form.patchValue({
        ...fs,
        installmentsEnabled: !!fs.installments,
        lateFeeEnabled: !!fs.lateFeeRule,
        lateFee: fs.lateFeeRule,
      });

      // Components
      fs.components.forEach((c) => this.components.push(this.componentGroup(c)));

      // Installments
      fs.installments?.forEach((i) => this.installments.push(this.installmentGroup(i)));

      // Lock editing if ACTIVE
      if (this.isLocked) {
        this.form.disable();
      }
    });
  }

  /* =====================================================
     GETTERS
     ===================================================== */

  /** Fee components form array */
  get components(): FormArray {
    return this.form.get('components') as FormArray;
  }

  /** Installments form array */
  get installments(): FormArray {
    return this.form.get('installments') as FormArray;
  }

  /** Whether structure is locked due to audit rules */
  get isLocked(): boolean {
    return this.editMode && this.currentStatus === 'ACTIVE';
  }

  /* =====================================================
     FORM GROUP HELPERS
     ===================================================== */

  /**
   * Creates a fee component form group
   */
  componentGroup(c?: any): FormGroup {
    return this.fb.group({
      code: [c?.code || '', Validators.required],
      name: [c?.name || '', Validators.required],
      amount: [c?.amount || 0, [Validators.required, Validators.min(0)]],
      mandatory: [c?.mandatory ?? true],
    });
  }

  /**
   * Creates an installment form group
   */
  installmentGroup(i?: any): FormGroup {
    return this.fb.group({
      label: [i?.label || '', Validators.required],
      dueDate: [i?.dueDate || '', Validators.required],
      amount: [i?.amount || 0, [Validators.required, Validators.min(0)]],
    });
  }

  /* =====================================================
     COMPONENT ACTIONS
     ===================================================== */

  addComponent(defaults?: {
    code?: string;
    name?: string;
    amount?: number;
    mandatory?: boolean;
  }): void {
    if (this.isLocked) return;
    this.components.push(this.componentGroup(defaults));
  }

  removeComponent(i: number): void {
    if (this.isLocked) return;
    this.components.removeAt(i);
  }

  /* =====================================================
     INSTALLMENT ACTIONS
     ===================================================== */

  toggleInstallments(): void {
    if (this.form.value.installmentsEnabled && this.installments.length === 0) {
      this.addInstallment();
    }
  }

  addInstallment(): void {
    this.installments.push(this.installmentGroup());
  }

  removeInstallment(i: number): void {
    this.installments.removeAt(i);
  }

  /* =====================================================
     APPLICABLE CLASSES
     ===================================================== */

  onClassToggle(cls: string, checked: boolean): void {
    const control = this.form.get('applicableClasses');
    if (!control) return;

    const list = [...control.value];
    checked ? list.push(cls) : list.splice(list.indexOf(cls), 1);

    // Ensure uniqueness
    control.setValue([...new Set(list)]);
  }

  selectAllClasses(): void {
    if (this.isLocked) return;
    this.form.patchValue({ applicableClasses: [...this.classes] });
  }

  clearAllClasses(): void {
    if (this.isLocked) return;
    this.form.patchValue({ applicableClasses: [] });
  }

  /* =====================================================
     PREVIEW CALCULATIONS
     ===================================================== */

  get totalFee(): number {
    return this.components.value.reduce((s: number, c: any) => s + Number(c.amount || 0), 0);
  }

  get admissionFee(): number {
    return this.components.value
      .filter((c: any) => c.code === 'ADM')
      .reduce((s: number, c: any) => s + Number(c.amount || 0), 0);
  }

  get recurringFee(): number {
    return this.totalFee - this.admissionFee;
  }

  get installmentTotal(): number {
    return this.installments.value.reduce((s: number, i: any) => s + Number(i.amount || 0), 0);
  }

  get installmentSummary(): { label: string; amount: number }[] {
    if (!this.form.value.installmentsEnabled) return [];
    return this.installments.value;
  }

  /* =====================================================
     AUTO SPLIT INSTALLMENTS
     ===================================================== */

  autoSplitInstallments(type: 'TERM' | 'MONTHLY'): void {
    if (this.isLocked) return;

    this.installments.clear();

    const recurring = this.recurringFee;
    if (recurring <= 0) return;

    const count = type === 'TERM' ? 3 : 12;
    const amount = Math.round(recurring / count);

    for (let i = 1; i <= count; i++) {
      this.installments.push(
        this.fb.group({
          label: [type === 'TERM' ? `Term ${i}` : `Month ${i}`, Validators.required],
          dueDate: ['', Validators.required],
          amount: [amount, Validators.required],
        }),
      );
    }

    this.form.get('installmentsEnabled')?.setValue(true);
  }

  /* =====================================================
     SAVE / NAVIGATION
     ===================================================== */

  save(publish = false): void {
    if (this.isLocked) return;

    // Validation: installment sum must match recurring fee
    if (this.form.value.installmentsEnabled && this.installmentTotal !== this.recurringFee) {
      alert('Installment total must match recurring fee amount.');
      return;
    }

    const payload: FeeStructure = {
      id: this.editMode ? this.route.snapshot.paramMap.get('id')! : 'FS-' + Date.now(),

      ...this.form.value,

      components: this.components.value,
      installments: this.form.value.installmentsEnabled ? this.installments.value : undefined,
      lateFeeRule: this.form.value.lateFeeEnabled ? this.form.value.lateFee : undefined,

      status: publish ? 'ACTIVE' : 'DRAFT',
      createdAt: new Date().toISOString(),
    };

    const req = this.editMode
      ? this.feeService.update(payload.id, payload)
      : this.feeService.create(payload);

    req.subscribe(() => this.router.navigate(['/finance/fees']));
  }

  goBack(): void {
    this.router.navigate(['/finance/fees']);
  }
}
