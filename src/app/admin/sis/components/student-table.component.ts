import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { StudentModel } from '../models/student.model';

@Component({
  selector: 'student-table',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <table>
      <thead>
        <tr>
          <th>Admission No</th>
          <th>Name</th>
          <th>Class</th>
          <th>Status</th>
          <th></th>
        </tr>
      </thead>

      <tbody>
        <tr *ngFor="let s of students">
          <td>{{ s.admissionNo }}</td>
          <td>{{ s.firstName }} {{ s.lastName }}</td>
          <td>{{ s.classId }} - {{ s.sectionId }}</td>
          <td>
            <span class="badge">{{ s.status }}</span>
          </td>
          <td>
            <a [routerLink]="['/sis/students', s.id]">View</a>
          </td>
        </tr>
      </tbody>
    </table>
  `,
  styles: [
    `
      table {
        width: 100%;
        border-collapse: collapse;
      }
      th,
      td {
        padding: 0.75rem;
        border-bottom: 1px solid #e5e7eb;
      }
      .badge {
        background: #dcfce7;
        padding: 0.25rem 0.5rem;
        border-radius: 6px;
      }
    `,
  ],
})
export class StudentTableComponent {
  @Input() students: StudentModel[] | null = [];
}
