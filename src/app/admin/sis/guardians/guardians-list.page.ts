import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { BehaviorSubject, combineLatest, map, Observable } from 'rxjs';
import { GuardiansService } from '../services/guardian.service';
import { GuardianModel } from '../models/guardian.model';

interface GuardianView extends GuardianModel {
  hasEmergency: boolean;
  hasPickup: boolean;
  hasFee: boolean;
}

@Component({
  selector: 'admin-guardians-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './guardians-list.page.html',
  styleUrls: ['./guardians-list.page.scss'],
})
export class GuardiansListPage {
  private search$ = new BehaviorSubject<string>('');
  private class$ = new BehaviorSubject<string | null>(null);
  private section$ = new BehaviorSubject<string | null>(null);
  private emergencyOnly$ = new BehaviorSubject<boolean>(false);
  private feeOnly$ = new BehaviorSubject<boolean>(false);

  view$!: Observable<GuardianView[]>;

  constructor(private guardianService: GuardiansService) {
    this.view$ = combineLatest([
      this.guardianService.list(),
      this.search$,
      this.class$,
      this.section$,
      this.emergencyOnly$,
      this.feeOnly$,
    ]).pipe(
      map(([guardians, search, cls, sec, emergencyOnly, feeOnly]) => {
        let data = guardians.map((g) => {
          const students = g.students.filter((s) => {
            if (!cls) return true;
            if (!sec) return s.classSection?.startsWith(cls);
            return s.classSection === `${cls}-${sec}`;
          });

          return {
            ...g,
            students,
            hasEmergency: students.some((s) => s.emergencyContact),
            hasPickup: students.some((s) => s.pickupAllowed),
            hasFee: students.some((s) => s.feeResponsible),
          };
        });

        data = data.filter((g) => g.students.length > 0);

        if (search) {
          data = data.filter(
            (g) => g.name.toLowerCase().includes(search) || g.mobile.includes(search)
          );
        }

        if (emergencyOnly) data = data.filter((g) => g.hasEmergency);
        if (feeOnly) data = data.filter((g) => g.hasFee);

        return data;
      })
    );
  }

  search(value: string) {
    this.search$.next(value.toLowerCase());
  }

  setClass(value: string) {
    this.class$.next(value || null);
  }

  setSection(value: string) {
    this.section$.next(value || null);
  }

  toggleEmergency(checked: boolean) {
    this.emergencyOnly$.next(checked);
  }

  toggleFee(checked: boolean) {
    this.feeOnly$.next(checked);
  }

  initials(name: string): string {
    return name
      .split(' ')
      .map((p) => p[0])
      .slice(0, 2)
      .join('')
      .toUpperCase();
  }
}
