import { Component, ChangeDetectionStrategy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { BehaviorSubject, Observable } from 'rxjs';

import { ClassService } from '../../services/class.service';
import { ClassMeta } from '../../models/class.model';
import { RosterStudent } from '../../models/class-roster.model';

@Component({
  standalone: true,
  selector: 'app-class-detail',
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './class-detail.page.html',
  styleUrls: ['./class-detail.page.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ClassDetailPage implements OnInit {
  class$!: Observable<ClassMeta | undefined>;
  roster$!: Observable<RosterStudent[]>;

  selectedStudent$ = new BehaviorSubject<RosterStudent | null>(null);

  filter = '';
  showOnlyAbsent = false;

  constructor(private route: ActivatedRoute, private service: ClassService) {}

  ngOnInit(): void {
    const classId = this.route.snapshot.paramMap.get('id')!;
    this.class$ = this.service.getClassById(classId);
    this.roster$ = this.service.getRosterForClass(classId);
  }

  openProfile(student: RosterStudent): void {
    this.selectedStudent$.next(student);
  }

  closeProfile(): void {
    this.selectedStudent$.next(null);
  }
}
