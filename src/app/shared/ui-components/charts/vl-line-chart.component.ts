import { ChangeDetectionStrategy, Component, Input, OnChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ChartConfiguration } from 'chart.js';
import { NgChartsModule } from 'ng2-charts';
import { VlChartData } from './chart.models';

@Component({
  selector: 'vl-line-chart',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, NgChartsModule],
  templateUrl: './vl-line-chart.component.html',
  styleUrls: ['./vl-line-chart.component.scss'],
})
export class VlLineChartComponent implements OnChanges {
  @Input({ required: true }) data!: VlChartData;
  @Input() title = '';

  chartData: ChartConfiguration<'line'>['data'] = {
    labels: [],
    datasets: [],
  };

  chartOptions: ChartConfiguration<'line'>['options'] = {
    responsive: true,
    maintainAspectRatio: false,
    animation: { duration: 600 },
    interaction: { intersect: false, mode: 'index' },
    scales: {
      y: {
        min: 80,
        max: 100,
        ticks: {
          callback: (v) => `${v}%`,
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
          label: (ctx) => ` ${ctx.parsed.y}% Attendance`,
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
        borderColor: '#3B82F6',
        backgroundColor: 'rgba(59,130,246,0.15)',
        fill: true,
        tension: 0.45,
        pointRadius: 4,
        pointHoverRadius: 6,
      })),
    };
  }
}
