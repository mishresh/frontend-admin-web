/**
 * Report UI Contract
 * ------------------
 * Used by Reports screen for configuration & rendering.
 */

export type ReportFilterType =
  | 'DATE_RANGE'
  | 'ACADEMIC_YEAR'
  | 'CLASS'
  | 'SECTION'
  | 'STATUS'
  | 'PAYMENT_MODE';

export interface ReportFilter {
  key: ReportFilterType;
  label: string;
  required?: boolean;
}

export interface ReportConfig {
  id: string;
  name: string;
  description: string;

  filters: ReportFilter[];
  exportFormats: Array<'PDF' | 'EXCEL'>;
}

export interface ReportRow {
  [key: string]: string | number;
}
