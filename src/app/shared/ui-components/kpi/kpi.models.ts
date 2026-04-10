export interface KpiModel {
  title: string;
  value: string | number;
  icon: string;
  variant: 'students' | 'staff' | 'attendance' | 'revenue';
  delta?: number;
  deltaLabel?: string;
}
