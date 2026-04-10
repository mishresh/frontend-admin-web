import { ChangeDetectionStrategy, Component, Input, OnChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ChartConfiguration } from 'chart.js';
import { NgChartsModule } from 'ng2-charts';
import { VlChartData } from './chart.models';

@Component({
  selector: 'vl-bar-chart',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, NgChartsModule],
  templateUrl: './vl-bar-chart.component.html',
  styleUrls: ['./vl-bar-chart.component.scss'],
})
export class VlBarChartComponent implements OnChanges {
  @Input({ required: true }) data!: VlChartData;
  @Input() title = '';

  chartData: ChartConfiguration<'bar'>['data'] = {
    labels: [],
    datasets: [],
  };

  chartOptions: ChartConfiguration<'bar'>['options'] = {
    responsive: true,
    maintainAspectRatio: false,
    animation: { duration: 600 },
    scales: {
      y: {
        ticks: {
          callback: (v) => `₹${(v as number) / 1000}k`,
          color: '#475569',
        },
        grid: { color: '#E5E7EB' },
      },
      x: {
        ticks: { color: '#475569' },
        grid: { display: false },
      },
    },
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: '#0F172A',
        callbacks: {
          label: (ctx) => ` ₹${ctx.parsed.y.toLocaleString('en-IN')}`,
        },
      },
    },
  };

  ngOnChanges(): void {
    if (!this.data) return;

    this.chartData = {
      labels: [...this.data.labels],
      datasets: this.data.series.map((s) => ({
        label: s.label,
        data: [...s.data],
        backgroundColor: '#22C55E',
        borderRadius: 8,
        barThickness: 42,
      })),
    };
  }
}
