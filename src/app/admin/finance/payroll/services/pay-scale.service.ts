import { Injectable } from '@angular/core';
import { PayScale } from '../models/pay-scale.model';
import { Observable, of } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class PayScaleService {
  private scales: PayScale[] = [
    {
      id: 'PS-TEACHER-A',
      name: 'Teacher Scale A',
      effectiveFrom: '2025-04-01',
      components: {
        basicPct: 60,
        hraPct: 25,
        allowancesPct: 15,
      },
      defaultGross: 45000,
    },
    {
      id: 'PS-ADMIN-A',
      name: 'Admin Scale A',
      effectiveFrom: '2025-04-01',
      components: {
        basicPct: 65,
        hraPct: 20,
        allowancesPct: 15,
      },
      defaultGross: 56000,
    },
  ];

  list(): Observable<PayScale[]> {
    return of(this.scales);
  }

  getById(id: string): Observable<PayScale | undefined> {
    return of(this.scales.find((s) => s.id === id));
  }

  save(scale: PayScale): Observable<void> {
    const index = this.scales.findIndex((s) => s.id === scale.id);
    if (index >= 0) this.scales[index] = scale;
    else this.scales.push(scale);
    return of(void 0);
  }
}
