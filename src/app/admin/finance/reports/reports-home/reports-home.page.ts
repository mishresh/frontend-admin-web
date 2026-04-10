import { Component } from '@angular/core';
import { ReportConfig, ReportRow, ReportFilterType } from '../../models/report.model';
import { ReportService } from '../../services/report.service';

@Component({
  selector: 'app-reports-home-page',
  templateUrl: './reports-home.page.html',
  styleUrls: ['./reports-home.page.scss'],
})
export class ReportsHomePage {
  /* ================= REPORTS ================= */

  reports: ReportConfig[] = [];
  selectedReport?: ReportConfig;

  /* ================= FILTERS ================= */

  selectedAcademicYear = '';
  fromDate = '';
  toDate = '';
  selectedClass = '';
  selectedStatus = '';

  academicYears = ['2025-26', '2024-25'];
  classes = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'];
  statuses = ['REQUESTED', 'APPROVED', 'PROCESSED'];

  /* ================= PREVIEW ================= */

  previewRows: ReportRow[] = [];
  previewColumns: string[] = [];

  today = new Date();

  constructor(private reportService: ReportService) {
    this.loadReports();
  }

  private loadReports(): void {
    this.reportService.list().subscribe((r) => (this.reports = r));
  }

  selectReport(report: ReportConfig): void {
    this.selectedReport = report;
    this.previewRows = [];
    this.previewColumns = [];
  }

  generate(): void {
    if (!this.selectedReport) return;

    const filters = {
      academicYear: this.selectedAcademicYear,
      fromDate: this.fromDate,
      toDate: this.toDate,
      class: this.selectedClass,
      status: this.selectedStatus,
    };

    this.reportService.generate(this.selectedReport.id, filters).subscribe((rows) => {
      this.previewRows = rows;
      this.previewColumns = rows.length ? Object.keys(rows[0]) : [];
    });
  }

  export(format: 'PDF' | 'EXCEL'): void {
    alert(`Exporting "${this.selectedReport?.name}" as ${format}`);
  }

  hasFilter(key: ReportFilterType): boolean {
    return !!this.selectedReport?.filters.some((f) => f.key === key);
  }
}
