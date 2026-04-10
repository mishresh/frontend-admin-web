// src/app/admin/sis/students/pages/student-profile/tabs/documents/documents.tab.ts
import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StudentModel, StudentDocument } from '../../../../../models/student.model';

@Component({
  standalone: true,
  selector: 'documents-tab',
  imports: [CommonModule],
  templateUrl: './documents.tab.html',
  styleUrls: ['./documents.tab.scss'],
})
export class DocumentsTab {
  @Input({ required: true }) student!: StudentModel;

  trackByKey(_: number, doc: StudentDocument): string {
    return doc.key;
  }
}
