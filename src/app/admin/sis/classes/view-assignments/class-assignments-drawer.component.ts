import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ClassMeta } from '../../models/class.model';

@Component({
  standalone: true,
  selector: 'class-assignments-drawer',
  imports: [CommonModule, RouterModule], // ✅ FIX
  templateUrl: './class-assignments-drawer.component.html',
  styleUrls: ['./class-assignments-drawer.component.scss'],
})
export class ClassAssignmentsDrawerComponent {
  @Input() section!: ClassMeta;
  @Output() close = new EventEmitter<void>();
}
