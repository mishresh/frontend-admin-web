// messaging.service.ts
import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { ClassMessage } from '../models/messaging.model';

@Injectable({ providedIn: 'root' })
export class MessagingService {
  sendToClass(classId: string, sectionId: string, payload: ClassMessage): Observable<boolean> {
    console.log('Message sent', { classId, sectionId, payload });
    return of(true);
  }
}
