import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Teacher } from '../models/teacher.model';

@Injectable({ providedIn: 'root' })
export class TeacherService {
  list(): Observable<Teacher[]> {
    return of([
      { id: 't1', name: 'Mrs. Anjali Verma' },
      { id: 't2', name: 'Mr. Rakesh Kumar' },
      { id: 't3', name: 'Ms. Pooja Singh' },
    ]);
  }

  assign(classId: string, teacherId: string): Observable<boolean> {
    console.log('Teacher assigned', classId, teacherId);
    return of(true);
  }
}
