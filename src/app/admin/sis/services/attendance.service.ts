import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { AttendanceRecord } from '../models/attendance.model';

@Injectable({ providedIn: 'root' })
export class AttendanceService {
  saveBulk(
    classId: string,
    sectionId: string,
    date: string,
    records: AttendanceRecord[]
  ): Observable<boolean> {
    console.log('Attendance saved', { classId, sectionId, date, records });
    return of(true);
  }
}
