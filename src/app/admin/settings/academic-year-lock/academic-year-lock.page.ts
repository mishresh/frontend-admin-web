import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AcademicYearLockFacade } from './academic-year-lock.facade';
import { Observable } from 'rxjs';
import { AcademicYearLockState } from './academic-year-lock.model';

@Component({
  standalone: true,
  selector: 'admin-academic-year-lock',
  imports: [CommonModule],
  templateUrl: './academic-year-lock.page.html',
  styleUrls: ['./academic-year-lock.page.scss'],
})
export class AcademicYearLockPage implements OnInit {
  readonly state$: Observable<AcademicYearLockState>;

  constructor(private readonly facade: AcademicYearLockFacade) {
    // ✅ SAFE: constructor runs before this is accessed
    this.state$ = this.facade.state();
  }

  ngOnInit(): void {
    this.facade.load();
  }

  lock(year: string): void {
    this.facade.lock(year);
  }

  unlock(year: string): void {
    this.facade.unlock(year);
  }
}
