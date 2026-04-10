import { Component, Input, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'vl-skeleton-box',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './vl-skeleton.component.html',
  styleUrls: ['./vl-skeleton.component.scss'],
})
export class VlSkeletonBoxComponent {
  @Input() height = '16px';
  @Input() width = '100%';
  @Input() radius = '8px';
}
