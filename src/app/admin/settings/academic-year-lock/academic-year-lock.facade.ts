import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { AcademicYearLockApi } from './academic-year-lock.api';
import { AcademicYearLockState } from './academic-year-lock.model';
import { AuditLogService } from '../../../shared/audit/audit-log.service';

@Injectable({ providedIn: 'root' })
export class AcademicYearLockFacade {
  private readonly state$ = new BehaviorSubject<AcademicYearLockState>({
    years: [],
    loading: true,
  });

  constructor(
    private api: AcademicYearLockApi,
    private audit: AuditLogService,
  ) {}

  state() {
    return this.state$.asObservable();
  }

  load(): void {
    this.api.list().subscribe((years) => {
      this.state$.next({ years, loading: false });
    });
  }

  lock(year: string): void {
    if (!confirm(`Lock academic year ${year}?\n\nThis will prevent ALL changes.`)) return;

    this.api.lock(year).subscribe(() => {
      this.audit.log({
        actor: 'Admin',
        action: 'ACADEMIC_YEAR_LOCK',
        entityType: 'AcademicYear',
        entityRef: year,
        details: `Academic year ${year} locked`,
      });

      this.update(year, true);
    });
  }

  unlock(year: string): void {
    if (!confirm(`Unlock academic year ${year}?\n\nProceed carefully.`)) return;

    this.api.unlock(year).subscribe(() => {
      this.audit.log({
        actor: 'Admin',
        action: 'ACADEMIC_YEAR_UNLOCK',
        entityType: 'AcademicYear',
        entityRef: year,
        details: `Academic year ${year} unlocked`,
      });

      this.update(year, false);
    });
  }

  private update(year: string, locked: boolean): void {
    const current = this.state$.value;

    this.state$.next({
      ...current,
      years: current.years.map((y) =>
        y.year === year
          ? {
              ...y,
              locked,
              lockedAt: locked ? new Date().toISOString() : undefined,
              lockedBy: locked ? 'Admin' : undefined,
            }
          : y,
      ),
    });
  }
}
