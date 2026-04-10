import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { KpiTileComponent } from './kpi-tile.component';
import { KpiModel } from './kpi.models';

@Component({
  selector: 'vl-kpi-section',
  standalone: true,
  imports: [CommonModule, KpiTileComponent],
  templateUrl: './kpi-section.component.html',
  styleUrls: ['./kpi-section.component.scss'],
})
export class KpiSectionComponent {
  @Input() kpis: KpiModel[] | null = null;
}
