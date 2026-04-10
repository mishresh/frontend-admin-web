import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { StaffPromotionRow } from '../models/class-promotion.model';

@Injectable({ providedIn: 'root' })
export class ClassPromotionApi {
  apply(rows: StaffPromotionRow[], fromYear: string, toYear: string): Observable<void> {
    console.log('[API] Applying staff promotion', { fromYear, toYear, rows });
    return of(void 0);
  }

  exportCsv(rows: StaffPromotionRow[]): Observable<Blob> {
    const header = ['Employee ID', 'Name', 'From Assignments', 'To Assignments', 'Status'];

    const csv = [
      header.join(','),
      ...rows.map((r) =>
        [
          r.employeeId,
          r.displayName,
          r.fromAssignments.map((a) => `${a.classId}-${a.section}`).join('|'),
          r.targetAssignments.map((a) => `${a.classId}-${a.section}`).join('|'),
          r.status,
        ].join(','),
      ),
    ].join('\n');

    return of(new Blob([csv], { type: 'text/csv' }));
  }
}
