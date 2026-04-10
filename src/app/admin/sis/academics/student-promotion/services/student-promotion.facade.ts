import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import {
  PromotionContext,
  StudentPromotionRow,
  PromotionReviewSummary,
} from '../models/student-promotion.model';
import { StudentPromotionApi } from './student-promotion.api';
import { isEligible, nextClass } from '../utils/promotion-rules.util';

@Injectable({ providedIn: 'root' })
export class StudentPromotionFacade {
  private rows$ = new BehaviorSubject<StudentPromotionRow[]>([]);
  private applied = false;
  private context?: PromotionContext;

  constructor(private api: StudentPromotionApi) {}

  rows() {
    return this.rows$.asObservable();
  }

  loadStudents(ctx: PromotionContext) {
    this.context = ctx;

    const students: StudentPromotionRow[] = Array.from({ length: 50 }).map((_, i) => {
      const active = i % 9 !== 0;
      const passed = i % 6 !== 0;

      const base: StudentPromotionRow = {
        id: `S${i}`,
        name: `Student ${i + 1}`,
        admissionNo: `ADM${100 + i}`,
        gender: i % 2 === 0 ? 'M' : 'F',

        currentClass: ctx.fromClass,
        currentSection: ctx.fromSection,

        status: active ? 'ACTIVE' : 'INACTIVE',
        feeStatus: i % 7 === 0 ? 'PENDING' : 'PAID',
        resultStatus: passed ? 'PASS' : 'FAIL',

        eligible: false,
        selected: false,

        targetClass: ctx.toClass || nextClass(ctx.fromClass),
        targetSection: ctx.toSection || ctx.fromSection,
      };

      const eligible = isEligible(base);
      return {
        ...base,
        eligible,
        selected: eligible,
        status: !passed ? 'REPEATER' : base.status,
      };
    });

    this.rows$.next(students);
  }

  toggle(id: string, selected: boolean) {
    this.rows$.next(this.rows$.value.map((r) => (r.id === id ? { ...r, selected } : r)));
  }

  selectAllFiltered(ids: string[]) {
    this.rows$.next(
      this.rows$.value.map((r) =>
        ids.includes(r.id) && r.eligible ? { ...r, selected: true } : r,
      ),
    );
  }

  deselectAllFiltered(ids: string[]) {
    this.rows$.next(
      this.rows$.value.map((r) => (ids.includes(r.id) ? { ...r, selected: false } : r)),
    );
  }

  bulkTargetUpdate(cls: string, sec: string) {
    this.rows$.next(
      this.rows$.value.map((r) =>
        r.selected ? { ...r, targetClass: cls, targetSection: sec } : r,
      ),
    );
  }

  review(): PromotionReviewSummary {
    const rows = this.rows$.value;
    const selected = rows.filter((r) => r.selected);

    const overrides = selected.filter(
      (r) => r.targetClass !== nextClass(r.currentClass) || r.targetSection !== r.currentSection,
    ).length;

    return {
      totalLoaded: rows.length,
      toPromote: selected.length,
      excluded: rows.length - selected.length,
      overrides,
    };
  }

  applyPromotion() {
    if (this.applied || !this.context) return;

    const selected = this.rows$.value.filter((r) => r.selected);
    if (!selected.length) return;

    this.applied = true;

    this.api
      .promoteBulk({
        context: this.context,
        students: selected,
        actor: 'ADMIN',
        timestamp: new Date().toISOString(),
      })
      .subscribe();
  }
  excludeSelected() {
    this['rows$'].next(
      this['rows$'].value.map((r) => (r.selected ? { ...r, selected: false } : r)),
    );
  }

  isApplied() {
    return this.applied;
  }
}
