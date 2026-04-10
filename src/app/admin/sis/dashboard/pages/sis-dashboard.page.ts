import { CommonModule } from '@angular/common';
import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';

import { KpiSectionComponent } from '../../../../shared/ui-components/kpi/kpi-section.component';
import { VlBarChartComponent } from '../../../../shared/ui-components/charts/vl-bar-chart.component';
import { VlLineChartComponent } from '../../../../shared/ui-components/charts/vl-line-chart.component';

import { SisDashboardFacade } from '../sis-dashboard.facade';
import { VlChartData } from '../../../../shared/ui-components/charts/chart.models';

@Component({
  selector: 'admin-sis-dashboard',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, KpiSectionComponent, VlBarChartComponent, VlLineChartComponent],
  templateUrl: './sis-dashboard.page.html',
  styleUrls: ['./sis-dashboard.page.scss'],
})
export class SisDashboardPage implements OnInit {
  funnelChartData!: VlChartData;
  classChartData!: VlChartData;

  constructor(public facade: SisDashboardFacade) {}

  ngOnInit(): void {
    this.facade.load();

    this.facade.funnel$.subscribe((funnel) => {
      this.funnelChartData = {
        labels: funnel.map((f) => f.stage),
        series: [{ label: 'Students', data: funnel.map((f) => f.count) }],
      };
    });

    this.facade.classes$.subscribe((classes) => {
      this.classChartData = {
        labels: classes.map((c) => c.className),
        series: [{ label: 'Students', data: classes.map((c) => c.students) }],
      };
    });
  }
}
