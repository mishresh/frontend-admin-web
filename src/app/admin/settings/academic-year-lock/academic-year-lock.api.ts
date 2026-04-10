import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { AcademicYearLockRow } from './academic-year-lock.model';

@Injectable({ providedIn: 'root' })
export class AcademicYearLockApi {
  list(): Observable<AcademicYearLockRow[]> {
    return of([
      {
        year: '2023-24',
        locked: true,
        lockedAt: '2024-04-01T10:30:00Z',
        lockedBy: 'Admin',
      },
      { year: '2024-25', locked: false },
      { year: '2025-26', locked: false },
    ]);
  }

  lock(year: string): Observable<void> {
    return of(void 0);
  }

  unlock(year: string): Observable<void> {
    return of(void 0);
  }
}
