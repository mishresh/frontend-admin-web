export interface SisKpi {
  title: string;
  value: string | number;
  icon: string;
  delta?: number;
  deltaLabel?: string;
  variant: 'students' | 'staff' | 'attendance' | 'revenue';
}

export interface EnrollmentFunnel {
  stage: string;
  count: number;
}

export interface ClassDistribution {
  className: string;
  students: number;
}

export interface SisActivity {
  message: string;
  time: string;
  type: 'add' | 'update' | 'warning';
}

export interface RiskAlert {
  title: string;
  description: string;
}
