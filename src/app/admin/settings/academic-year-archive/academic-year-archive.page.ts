import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LOCKED_ACADEMIC_YEARS } from '../../../shared/utils/academic-year.util';
import { AuditLogService } from '../../../shared/audit/audit-log.service';

@Component({
  standalone: true,
  imports: [CommonModule],
  templateUrl: './academic-year-archive.page.html',
  styleUrls: ['./academic-year-archive.page.scss'],
})
export class AcademicYearArchivePage {
  years = ['2023-24', '2024-25', '2025-26'];
  archived: string[] = [];

  constructor(private audit: AuditLogService) {}

  canArchive(y: string): boolean {
    return LOCKED_ACADEMIC_YEARS.includes(y) && !this.archived.includes(y);
  }

  archive(y: string): void {
    if (!this.canArchive(y)) return;

    this.archived.push(y);

    this.audit.log({
      actor: 'Admin',
      action: 'ACADEMIC_YEAR_ARCHIVE',
      entityType: 'AcademicYear',
      entityRef: y,
      details: `Archived academic year ${y}`,
    });
  }
}
