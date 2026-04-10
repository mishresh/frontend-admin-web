import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PromotionContext } from '../../models/student-promotion.model';

@Component({
  standalone: true,
  selector: 'promotion-context-panel',
  imports: [CommonModule, FormsModule],
  templateUrl: './promotion-context-panel.component.html',
  styleUrls: ['./promotion-context-panel.component.scss'],
})
export class PromotionContextPanelComponent {
  @Output() load = new EventEmitter<PromotionContext>();

  ctx: PromotionContext = {
    academicYear: '2024-25',
    fromClass: '',
    fromSection: '',
    toClass: '',
    toSection: '',
  };

  submit() {
    if (!this.ctx.fromClass || !this.ctx.fromSection) return;
    if (!this.ctx.toClass) this.ctx.toClass = `${+this.ctx.fromClass + 1}`;
    this.load.emit(this.ctx);
  }
}
