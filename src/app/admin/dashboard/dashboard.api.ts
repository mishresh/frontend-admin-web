import { Injectable } from '@angular/core';
import { Observable, of, delay } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class DashboardApi {
  loadDashboardStats(): Observable<any> {
    return of({
      students: 1240,
      teachers: 68,
      attendancePercent: 92,
      monthlyRevenue: 185000,
    }).pipe(delay(800));
  }
}
