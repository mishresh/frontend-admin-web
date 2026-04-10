import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import {
  SisKpi,
  EnrollmentFunnel,
  ClassDistribution,
  SisActivity,
  RiskAlert,
} from './sis-dashboard.models';

@Injectable({ providedIn: 'root' })
export class SisDashboardService {
  getKpis(): Observable<SisKpi[]> {
    return of([
      {
        title: 'Students',
        value: 1240,
        icon: '🎓',
        variant: 'students',
        delta: 4.2,
        deltaLabel: 'Since last month',
      },
      { title: 'Staff', value: 84, icon: '👩‍🏫', variant: 'staff' },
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
    ]);
  }

  getEnrollmentFunnel(): Observable<EnrollmentFunnel[]> {
    return of([
      { stage: 'Applied', count: 320 },
      { stage: 'Admitted', count: 260 },
      { stage: 'Enrolled', count: 240 },
      { stage: 'Active', count: 220 },
    ]);
  }

  getClassDistribution(): Observable<ClassDistribution[]> {
    return of([
      { className: 'Class 1', students: 45 },
      { className: 'Class 2', students: 52 },
      { className: 'Class 3', students: 49 },
      { className: 'Class 4', students: 55 },
    ]);
  }

  getActivities(): Observable<SisActivity[]> {
    return of([
      { message: 'New admission added (Class 3)', time: '10 mins ago', type: 'add' },
      { message: 'Student transferred section', time: '1 hour ago', type: 'update' },
      { message: 'Low attendance detected', time: 'Today', type: 'warning' },
    ]);
  }

  getRiskAlerts(): Observable<RiskAlert[]> {
    return of([
      { title: 'Low Attendance', description: '18 students below 75%' },
      { title: 'Incomplete Profiles', description: '12 student profiles missing data' },
    ]);
  }
}
