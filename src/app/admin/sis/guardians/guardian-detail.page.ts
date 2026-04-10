import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { GuardiansService } from '../services/guardian.service';
import { GuardianModel, GuardianStudentLink } from '../models/guardian.model';
import { LinkStudentModal } from './components/link-student.modal';

@Component({
  standalone: true,
  selector: 'admin-guardian-detail',
  imports: [CommonModule, LinkStudentModal],
  templateUrl: './guardian-detail.page.html',
  styleUrls: ['./guardian-detail.page.scss'],
})
export class GuardianDetailPage implements OnInit {
  guardian!: GuardianModel;
  showLinkModal = false;

  constructor(private route: ActivatedRoute, private service: GuardiansService) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id')!;
    this.guardian = this.service.getById(id);
  }

  toggle(studentId: string, field: keyof GuardianStudentLink) {
    const s = this.guardian.students.find((st) => st.studentId === studentId)!;
    this.service.updateStudentPermission(this.guardian.id, studentId, {
      [field]: !s[field],
    });
  }
}
