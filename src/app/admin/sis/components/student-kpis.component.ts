import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'student-kpis',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="kpis">
      <div class="kpi">Total Students <strong>1240</strong></div>
      <div class="kpi">Active <strong>1180</strong></div>
      <div class="kpi">Inactive <strong>60</strong></div>
      <div class="kpi warning">Low Attendance <strong>18</strong></div>
    </div>
  `,
  styles: [
    `
      .kpis {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 1rem;
      }
      .kpi {
        background: #fff;
        padding: 1rem;
        border-radius: 14px;
      }
      .warning {
        background: #fff7ed;
      }
    `,
  ],
})
export class StudentKpisComponent {}
