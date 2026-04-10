import { Injectable } from '@angular/core';
import { StaffSalaryProfile } from '../models/staff-salary-profile.model';
import { Observable, of } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class StaffSalaryService {
  private profiles: StaffSalaryProfile[] = [];

  getByStaffId(staffId: string): Observable<StaffSalaryProfile | undefined> {
    return of(this.profiles.find((p) => p.staffId === staffId));
  }

  save(profile: StaffSalaryProfile): Observable<void> {
    const idx = this.profiles.findIndex((p) => p.staffId === profile.staffId);
    if (idx >= 0) this.profiles[idx] = profile;
    else this.profiles.push(profile);
    return of(void 0);
  }
}
