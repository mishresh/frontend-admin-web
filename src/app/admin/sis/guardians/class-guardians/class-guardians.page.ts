import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GuardiansService } from '../../services/guardian.service';
import { GuardianModel, GuardianStudentLink } from '../../models/guardian.model';

interface StudentGuardianRow {
  guardian: GuardianModel;
  link: GuardianStudentLink;
}

@Component({
  standalone: true,
  selector: 'admin-class-guardians',
  imports: [CommonModule],
  templateUrl: './class-guardians.page.html',
  styleUrls: ['./class-guardians.page.scss'],
})
export class ClassGuardiansPage {
  classId = '';
  sectionId = '';

  emergencyOnly = false;
  pickupOnly = false;
  feeOnly = false;

  guardians: GuardianModel[] = [];

  constructor(private guardianService: GuardiansService) {
    this.guardianService.list().subscribe((g) => {
      this.guardians = g;
    });
  }

  // 🔹 change handlers (NO ngModel)
  setClass(value: string) {
    this.classId = value;
  }

  setSection(value: string) {
    this.sectionId = value;
  }

  toggleEmergency(value: boolean) {
    this.emergencyOnly = value;
  }

  togglePickup(value: boolean) {
    this.pickupOnly = value;
  }

  toggleFee(value: boolean) {
    this.feeOnly = value;
  }

  // 🔹 STUDENT-FIRST grouping (typed)
  get groupedByStudent(): Record<string, StudentGuardianRow[]> {
    const result: Record<string, StudentGuardianRow[]> = {};
    const classSection = `${this.classId}-${this.sectionId}`;

    if (!this.classId || !this.sectionId) return result;

    this.guardians.forEach((guardian) => {
      guardian.students.forEach((link) => {
        if (link.classSection !== classSection) return;
        if (this.emergencyOnly && !link.emergencyContact) return;
        if (this.pickupOnly && !link.pickupAllowed) return;
        if (this.feeOnly && !link.feeResponsible) return;

        if (!result[link.studentName]) {
          result[link.studentName] = [];
        }

        result[link.studentName].push({
          guardian,
          link,
        });
      });
    });

    return result;
  }
}
