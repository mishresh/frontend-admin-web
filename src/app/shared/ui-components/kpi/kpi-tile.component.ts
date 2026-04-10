import { Component, Input, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { KpiModel } from './kpi.models';

@Component({
  selector: 'vl-kpi-tile',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './kpi-tile.component.html',
  styleUrls: ['./kpi-tile.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class KpiTileComponent {
  @Input() kpi!: KpiModel;
}
