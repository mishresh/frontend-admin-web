export interface VlChartSeries {
  label: string;
  data: number[];
}

export interface VlChartData {
  labels: string[];
  series: VlChartSeries[];
}
