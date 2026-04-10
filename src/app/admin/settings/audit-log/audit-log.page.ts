import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuditLogService } from '../../../shared/audit/audit-log.service';
import { Observable } from 'rxjs';
import { AuditLog } from '../../../shared/audit/audit-log.model';

@Component({
  standalone: true,
  imports: [CommonModule],
  templateUrl: './audit-log.page.html',
  styleUrls: ['./audit-log.page.scss'],
})
export class AuditLogPage {
  logs$!: Observable<AuditLog[]>;

  constructor(private audit: AuditLogService) {
    this.logs$ = this.audit.list();
  }
}
