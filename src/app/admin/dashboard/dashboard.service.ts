import { Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { DashboardApi } from './dashboard.api';
import { KpiModel } from '../../shared/ui-components/kpi/kpi.models';

@Injectable({ providedIn: 'root' })
export class DashboardService {
  constructor(private api: DashboardApi) {}

  getKpis(): Observable<KpiModel[]> {
    return this.api.loadDashboardStats().pipe(
      map((res) => [
        {
          title: 'Total Students',
          value: res.students,
          icon: '🎓',
          variant: 'students',
          delta: res.studentsDelta, // optional
          deltaLabel: 'this month',
        },
        {
          title: 'Active Staff',
          value: res.teachers,
          icon: '👨‍🏫',
          variant: 'staff',
        },
        {
          title: 'Attendance %',
          value: res.attendancePercent + '%',
          icon: '📊',
          variant: 'attendance',
          delta: res.attendanceDelta,
          deltaLabel: 'increase',
        },
        {
          title: 'Monthly Revenue',
          value: '₹ ' + res.monthlyRevenue.toLocaleString(),
          icon: '💰',
          variant: 'revenue',
        },
      ])
    );
  }
}
