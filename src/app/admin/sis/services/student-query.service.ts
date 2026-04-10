// src/app/admin/sis/services/student-query.service.ts
import { Injectable } from '@angular/core';
import { StudentModel } from '../models/student.model';

@Injectable({ providedIn: 'root' })
export class StudentQueryService {
  filter(
    students: StudentModel[],
    search = '',
    classId?: string,
    sectionId?: string,
    status?: string
  ): StudentModel[] {
    const q = search.toLowerCase();
    return students.filter((s) => {
      if (classId && s.classId !== classId) return false;
      if (sectionId && s.sectionId !== sectionId) return false;
      if (status && s.status !== status) return false;
      if (!q) return true;
      return (
        `${s.firstName} ${s.lastName}`.toLowerCase().includes(q) ||
        s.admissionNo.toLowerCase().includes(q) ||
        s.primaryGuardian?.name.toLowerCase().includes(q)
      );
    });
  }
}
