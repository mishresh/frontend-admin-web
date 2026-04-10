import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

interface FeeHead {
  id: string;
  code: string; // TUI, EXM, TRN
  name: string;
  defaultAmount: number;
  active: boolean;
}

@Component({
  selector: 'app-fee-heads-page',
  templateUrl: './fee-heads.page.html',
  styleUrls: ['./fee-heads.page.scss'],
})
export class FeeHeadsPage implements OnInit {
  feeHeads: FeeHead[] = [];

  form!: FormGroup;
  showModal = false;
  editMode = false;
  selectedId: string | null = null;

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.initForm();
    this.loadMockData();
  }

  private initForm(): void {
    this.form = this.fb.group({
      code: ['', [Validators.required, Validators.maxLength(5)]],
      name: ['', Validators.required],
      defaultAmount: [0, [Validators.required, Validators.min(0)]],
    });
  }

  private loadMockData(): void {
    this.feeHeads = [
      {
        id: 'fh-1',
        code: 'TUI',
        name: 'Tuition Fee',
        defaultAmount: 30000,
        active: true,
      },
      {
        id: 'fh-2',
        code: 'EXM',
        name: 'Exam Fee',
        defaultAmount: 2500,
        active: true,
      },
      {
        id: 'fh-3',
        code: 'TRN',
        name: 'Transport Fee',
        defaultAmount: 12000,
        active: false,
      },
    ];
  }

  /* ================= ACTIONS ================= */

  openAdd(): void {
    this.editMode = false;
    this.selectedId = null;
    this.form.reset({ defaultAmount: 0 });
    this.showModal = true;
  }

  openEdit(head: FeeHead): void {
    this.editMode = true;
    this.selectedId = head.id;
    this.form.patchValue({
      code: head.code,
      name: head.name,
      defaultAmount: head.defaultAmount,
    });
    this.showModal = true;
  }

  closeModal(): void {
    this.showModal = false;
  }

  save(): void {
    if (this.form.invalid) return;

    const value = this.form.value;

    if (this.editMode && this.selectedId) {
      const idx = this.feeHeads.findIndex((f) => f.id === this.selectedId);
      if (idx !== -1) {
        this.feeHeads[idx] = {
          ...this.feeHeads[idx],
          code: value.code.toUpperCase(),
          name: value.name,
          defaultAmount: value.defaultAmount,
        };
      }
    } else {
      const newHead: FeeHead = {
        id: 'fh-' + Date.now(),
        code: value.code.toUpperCase(),
        name: value.name,
        defaultAmount: value.defaultAmount,
        active: true,
      };
      this.feeHeads.push(newHead);
    }

    this.closeModal();
  }

  toggleStatus(head: FeeHead): void {
    head.active = !head.active;
  }
}
