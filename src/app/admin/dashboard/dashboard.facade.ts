import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { DashboardService } from './dashboard.service';
import { KpiModel } from '../../shared/ui-components/kpi/kpi.models';

@Injectable({ providedIn: 'root' })
export class DashboardFacade {
  private kpisSubject = new BehaviorSubject<KpiModel[]>([]);
  kpis$ = this.kpisSubject.asObservable();

  constructor(private service: DashboardService) {}

  load(done?: () => void): void {
    // Simulate API call (replace later)
    setTimeout(() => {
      const kpis: KpiModel[] = [
        {
          title: 'Students',
          value: 1240,
          icon: '🎓',
          variant: 'students',
          delta: 4.2,
          deltaLabel: 'Since last month',
        },
        {
          title: 'Staff',
          value: 84,
          icon: '👩‍🏫',
          variant: 'staff',
        },
        {
          title: 'Attendance',
          value: '93%',
          icon: '📊',
          variant: 'attendance',
          delta: 1.8,
          deltaLabel: 'Weekly avg',
        },
        {
          title: 'Revenue',
          value: '₹1.55L',
          icon: '💰',
          variant: 'revenue',
          delta: 6.1,
          deltaLabel: 'This month',
        },
      ];

      this.kpisSubject.next(kpis);
      done?.();
    }, 800);
  }
}
