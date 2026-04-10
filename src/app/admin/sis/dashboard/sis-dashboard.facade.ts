import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { SisDashboardService } from './sis-dashboard.service';
import {
  SisKpi,
  EnrollmentFunnel,
  ClassDistribution,
  SisActivity,
  RiskAlert,
} from './sis-dashboard.models';

@Injectable({ providedIn: 'root' })
export class SisDashboardFacade {
  loading$ = new BehaviorSubject<boolean>(true);

  kpis$ = new BehaviorSubject<SisKpi[]>([]);
  funnel$ = new BehaviorSubject<EnrollmentFunnel[]>([]);
  classes$ = new BehaviorSubject<ClassDistribution[]>([]);
  activities$ = new BehaviorSubject<SisActivity[]>([]);
  risks$ = new BehaviorSubject<RiskAlert[]>([]);

  constructor(private service: SisDashboardService) {}

  load(): void {
    this.loading$.next(true);

    setTimeout(() => {
      this.service.getKpis().subscribe((v) => this.kpis$.next(v));
      this.service.getEnrollmentFunnel().subscribe((v) => this.funnel$.next(v));
      this.service.getClassDistribution().subscribe((v) => this.classes$.next(v));
      this.service.getActivities().subscribe((v) => this.activities$.next(v));
      this.service.getRiskAlerts().subscribe((v) => this.risks$.next(v));
      this.loading$.next(false);
    }, 600);
  }
}
