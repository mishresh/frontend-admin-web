import { Injectable } from '@angular/core';
import { Observable, of, throwError } from 'rxjs';
import { delay } from 'rxjs/operators';

@Injectable({ providedIn: 'root' })
export class StudentPromotionApi {
  promoteBulk(payload: any): Observable<{ batchId: string }> {
    console.log('PROMOTION PAYLOAD', payload);

    // simulate success
    return of({ batchId: 'PROMO_' + Date.now() }).pipe(delay(1000));
  }
}
