import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { AuditLog } from './audit-log.model';

@Injectable({ providedIn: 'root' })
export class AuditLogService {
  private logs: AuditLog[] = [];

  log(entry: Omit<AuditLog, 'id' | 'timestamp'>): void {
    this.logs.unshift({
      ...entry,
      id: crypto.randomUUID(),
      timestamp: new Date().toISOString(),
    });
  }

  list(): Observable<AuditLog[]> {
    return of(this.logs);
  }
}
