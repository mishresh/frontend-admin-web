import { Component, Input } from '@angular/core';

@Component({
  selector: 'vl-kpi-card',
  templateUrl: './kpi-card.component.html',
})
export class KpiCardComponent {
  @Input() label!: string;
  @Input() value!: string | number;
}
