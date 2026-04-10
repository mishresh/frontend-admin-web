import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { SisService } from '../services/sis.service';
import { StudentModel } from '../models/student.model';

@Injectable({ providedIn: 'root' })
export class SisFacade {
  private studentsSubject = new BehaviorSubject<StudentModel[]>([]);
  students$ = this.studentsSubject.asObservable();

  constructor(private service: SisService) {}

  loadStudents(filters: any = {}) {
    this.service.getStudents(filters).subscribe({
      next: (students) => this.studentsSubject.next(students),
    });
  }

  getStudent(id: string) {
    return this.service.getStudent(id);
  }
}
