import { CommonModule } from '@angular/common';
import { Observable } from 'rxjs';
import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';

import { KpiSectionComponent } from '../../../shared/ui-components/kpi/kpi-section.component';
import { KpiModel } from '../../../shared/ui-components/kpi/kpi.models';
import { DashboardFacade } from '../dashboard.facade';

/* Charts */
import { VlLineChartComponent } from '../../../shared/ui-components/charts/vl-line-chart.component';
import { VlBarChartComponent } from '../../../shared/ui-components/charts/vl-bar-chart.component';
import { VlChartData } from '../../../shared/ui-components/charts/chart.models';

@Component({
  selector: 'admin-dashboard-page',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, KpiSectionComponent, VlLineChartComponent, VlBarChartComponent],
  templateUrl: './dashboard.page.html',
  styleUrls: ['./dashboard.page.scss'],
})
export class DashboardPage implements OnInit {
  kpis$!: Observable<KpiModel[]>;

  attendanceChart: VlChartData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
    series: [{ label: 'Attendance %', data: [92, 94, 90, 96, 93] }],
  };

  revenueChart: VlChartData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr'],
    series: [{ label: 'Revenue (₹)', data: [120000, 135000, 142000, 155000] }],
  };

  constructor(private facade: DashboardFacade) {}

  ngOnInit(): void {
    this.kpis$ = this.facade.kpis$;
    this.facade.load();
  }
}
