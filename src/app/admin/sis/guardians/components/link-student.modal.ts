import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { GuardiansService } from '../../services/guardian.service';
import { GuardianStudentLink } from '../../models/guardian.model';

@Component({
  standalone: true,
  selector: 'link-student-modal',
  imports: [CommonModule, FormsModule],
  templateUrl: './link-student.modal.html',
  styleUrls: ['./link-student.modal.scss'],
})
export class LinkStudentModal {
  @Input() guardianId!: string;
  @Output() close = new EventEmitter<void>();

  model: GuardianStudentLink = {
    studentId: '',
    studentName: '',
    admissionNo: '',
    relation: 'GUARDIAN',
    isPrimary: false,
    emergencyContact: false,
    pickupAllowed: false,
    feeResponsible: false,
    academicResponsible: false,
  };

  constructor(private service: GuardiansService) {}

  submit() {
    this.service.linkStudent(this.guardianId, this.model);
    this.close.emit();
  }
}
