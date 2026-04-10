import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { ReportConfig, ReportRow, ReportFilter, ReportFilterType } from '../models/report.model';

@Injectable({ providedIn: 'root' })
export class ReportService {
  /* ===============================
   * REPORT DEFINITIONS (FINAL)
   * =============================== */

  private reports: ReportConfig[] = [
    {
      id: 'DAILY_COLLECTION',
      name: 'Daily Collection Report',
      description: 'Total fees collected per day',
      filters: [
        { key: 'ACADEMIC_YEAR', label: 'Academic Year', required: true },
        { key: 'DATE_RANGE', label: 'Date Range', required: true },
      ],
      exportFormats: ['PDF', 'EXCEL'],
    },
    {
      id: 'CLASS_PENDING',
      name: 'Class-wise Pending Fees',
      description: 'Outstanding fees grouped by class',
      filters: [
        { key: 'ACADEMIC_YEAR', label: 'Academic Year', required: true },
        { key: 'CLASS', label: 'Class' },
      ],
      exportFormats: ['PDF', 'EXCEL'],
    },
    {
      id: 'GUARDIAN_DUES',
      name: 'Guardian-wise Dues',
      description: 'Total pending fees per guardian',
      filters: [{ key: 'ACADEMIC_YEAR', label: 'Academic Year', required: true }],
      exportFormats: ['PDF', 'EXCEL'],
    },
    {
      id: 'STUDENT_LEDGER',
      name: 'Student Ledger',
      description: 'Complete fee history of a student',
      filters: [
        { key: 'ACADEMIC_YEAR', label: 'Academic Year', required: true },
        { key: 'CLASS', label: 'Class' },
      ],
      exportFormats: ['PDF'],
    },
    {
      id: 'PAYMENT_MODE',
      name: 'Payment Mode Summary',
      description: 'Breakdown of collections by payment mode',
      filters: [{ key: 'DATE_RANGE', label: 'Date Range' }],
      exportFormats: ['EXCEL'],
    },
    {
      id: 'REFUND_SUMMARY',
      name: 'Refund Summary',
      description: 'All refunds issued in selected period',
      filters: [
        { key: 'DATE_RANGE', label: 'Date Range' },
        { key: 'STATUS', label: 'Refund Status' },
      ],
      exportFormats: ['PDF', 'EXCEL'],
    },
  ];

  /* ===============================
   * PUBLIC API
   * =============================== */

  list(): Observable<ReportConfig[]> {
    return of(this.reports);
  }

  getById(id: string): Observable<ReportConfig | undefined> {
    return of(this.reports.find((r) => r.id === id));
  }

  /**
   * Generate report preview data
   * (Mock implementation – backend will replace this)
   */
  generate(reportId: string, filters: Record<string, string>): Observable<ReportRow[]> {
    switch (reportId) {
      case 'DAILY_COLLECTION':
        return of(this.dailyCollection());

      case 'CLASS_PENDING':
        return of(this.classPending());

      case 'GUARDIAN_DUES':
        return of(this.guardianDues());

      case 'STUDENT_LEDGER':
        return of(this.studentLedger());

      case 'PAYMENT_MODE':
        return of(this.paymentModeSummary());

      case 'REFUND_SUMMARY':
        return of(this.refundSummary());

      default:
        return of([]);
    }
  }

  /* ===============================
   * MOCK DATA GENERATORS (REALISTIC)
   * =============================== */

  private dailyCollection(): ReportRow[] {
    return [
      { Date: '26 Jan 2026', Amount: 45000 },
      { Date: '27 Jan 2026', Amount: 52000 },
      { Date: '28 Jan 2026', Amount: 38000 },
    ];
  }

  private classPending(): ReportRow[] {
    return [
      { Class: '1', Students: 12, PendingAmount: 18000 },
      { Class: '2', Students: 8, PendingAmount: 12500 },
      { Class: '3', Students: 5, PendingAmount: 9000 },
    ];
  }

  private guardianDues(): ReportRow[] {
    return [
      { Guardian: 'Suresh Verma', Students: 2, PendingAmount: 6500 },
      { Guardian: 'Anita Sharma', Students: 1, PendingAmount: 3200 },
      { Guardian: 'Rakesh Singh', Students: 3, PendingAmount: 9800 },
    ];
  }

  private studentLedger(): ReportRow[] {
    return [
      {
        Date: '10 Jun 2025',
        Description: 'Term 1 Fee',
        Debit: 15000,
        Credit: 0,
        Balance: 15000,
      },
      {
        Date: '20 Jun 2025',
        Description: 'Fee Payment',
        Debit: 0,
        Credit: 8000,
        Balance: 7000,
      },
      {
        Date: '15 Jul 2025',
        Description: 'Fee Payment',
        Debit: 0,
        Credit: 7000,
        Balance: 0,
      },
    ];
  }

  private paymentModeSummary(): ReportRow[] {
    return [
      { Mode: 'Cash', Amount: 38000 },
      { Mode: 'UPI', Amount: 72000 },
      { Mode: 'Bank Transfer', Amount: 41000 },
    ];
  }

  private refundSummary(): ReportRow[] {
    return [
      {
        Date: '18 Jan 2026',
        Student: 'Aarav Sharma',
        Amount: 1500,
        Status: 'Processed',
      },
      {
        Date: '22 Jan 2026',
        Student: 'Isha Verma',
        Amount: 500,
        Status: 'Approved',
      },
    ];
  }
}
