import { KpiModel } from '../../shared/ui-components/kpi/kpi.models';

export interface DashboardState {
  kpis: KpiModel[];
  loading: boolean;
}
