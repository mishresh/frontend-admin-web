// src/app/admin/finance/invoices/bulk-generate-modal/bulk-generate-modal.component.ts
import { Component, EventEmitter, Output } from '@angular/core';
import { FeeDemandService } from '../../services/fee-demand.service';

interface PreviewStudent {
  studentId: string;
  studentName: string;
  admissionNo: string;
  guardianName: string;
  amount: number;
}

@Component({
  selector: 'app-bulk-generate-modal',
  templateUrl: './bulk-generate-modal.component.html',
  styleUrls: ['./bulk-generate-modal.component.scss'],
})
export class BulkGenerateModalComponent {
  @Output() close = new EventEmitter<void>();

  academicYear = '2024-25';
  className = '1-A';
  feeStructureName = 'Class 1 Annual Fees';
  feeStructureId = 'FS-1';

  students: PreviewStudent[] = [
    {
      studentId: 'S1',
      studentName: 'Aarav Sharma',
      admissionNo: 'ADM001',
      guardianName: 'S. Sharma',
      amount: 25000,
    },
    {
      studentId: 'S2',
      studentName: 'Isha Verma',
      admissionNo: 'ADM002',
      guardianName: 'R. Verma',
      amount: 25000,
    },
  ];

  confirming = false;

  constructor(private feeDemandService: FeeDemandService) {}

  get totalAmount(): number {
    return this.students.reduce((s, i) => s + i.amount, 0);
  }

  generate(): void {
    this.confirming = true;

    this.feeDemandService
      .bulkGenerate({
        academicYear: this.academicYear,
        className: this.className,
        feeStructureId: this.feeStructureId,
        students: this.students.map((s) => ({
          studentId: s.studentId,
          studentName: s.studentName,
          admissionNo: s.admissionNo,
          guardianName: s.guardianName,
          className: this.className,
          amount: s.amount,
        })),
      })
      .subscribe(() => {
        this.confirming = false;
        this.close.emit();
      });
  }
}
