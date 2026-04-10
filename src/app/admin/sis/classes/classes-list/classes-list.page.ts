// src/app/admin/sis/classes/classes-list/classes-list.page.ts

import { Component, ChangeDetectionStrategy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { BehaviorSubject, combineLatest, map, Observable } from 'rxjs';

import { ClassMeta } from '../../models/class.model';
import { ClassService } from '../../services/class.service';
import { ClassAssignmentsDrawerComponent } from '../view-assignments/class-assignments-drawer.component';

/* ================= UI MODELS ================= */

type AssignmentStatus = 'COMPLETE' | 'PARTIAL' | 'MISSING';

interface UIClassSection extends ClassMeta {
  assignmentStatus: AssignmentStatus;
}

interface GroupedClasses {
  className: string;
  sections: UIClassSection[];
}

@Component({
  selector: 'admin-classes-list-page',
  standalone: true,
  imports: [CommonModule, RouterModule, ClassAssignmentsDrawerComponent],
  templateUrl: './classes-list.page.html',
  styleUrls: ['./classes-list.page.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ClassesListPage implements OnInit {
  /* ================= UI CONSTANTS ================= */

  classOptions = [
    'Nursery',
    'LKG',
    'UKG',
    '1',
    '2',
    '3',
    '4',
    '5',
    '6',
    '7',
    '8',
    '9',
    '10',
    '11',
    '12',
  ];

  /* ================= STATE ================= */

  selectedSection?: UIClassSection;

  private academicYear$ = new BehaviorSubject<string>('2025-26');
  private classFilter$ = new BehaviorSubject<string>('ALL');
  private search$ = new BehaviorSubject<string>('');
  private classes$ = new BehaviorSubject<ClassMeta[]>([]);

  /* ================= VIEW ================= */

  readonly view$: Observable<GroupedClasses[]> = combineLatest([
    this.classes$,
    this.academicYear$,
    this.classFilter$,
    this.search$,
  ]).pipe(
    map(([classes, ay, cls, search]) => {
      let data = classes.filter((c) => c.academicYear === ay);

      if (cls !== 'ALL') {
        data = data.filter((c) => c.className === cls);
      }

      if (search.trim()) {
        const q = search.toLowerCase();
        data = data.filter(
          (c) =>
            c.className.toLowerCase().includes(q) ||
            c.section.toLowerCase().includes(q) ||
            c.classTeacher?.name.toLowerCase().includes(q),
        );
      }

      /* ===== Map → UI model (derive assignment status) ===== */
      const uiData: UIClassSection[] = data.map((c) => ({
        ...c,
        assignmentStatus: this.computeAssignmentStatus(c),
      }));

      /* ===== Group by class ===== */
      const grouped = new Map<string, UIClassSection[]>();
      uiData.forEach((c) => {
        grouped.set(c.className, [...(grouped.get(c.className) || []), c]);
      });

      return Array.from(grouped.entries()).map(([className, sections]) => ({
        className,
        sections,
      }));
    }),
  );

  constructor(private service: ClassService) {}

  ngOnInit(): void {
    this.service.listClasses().subscribe((classes) => {
      this.classes$.next(classes);
    });
  }

  /* ================= UI HELPERS ================= */

  private computeAssignmentStatus(c: ClassMeta): AssignmentStatus {
    const hasClassTeacher = !!c.classTeacher;
    const subjectCount = c.subjectTeachers?.length ?? 0;

    if (!hasClassTeacher && subjectCount === 0) {
      return 'MISSING';
    }

    if (hasClassTeacher && subjectCount > 0) {
      return 'COMPLETE';
    }

    return 'PARTIAL';
  }

  /* ================= UI HANDLERS ================= */

  changeYear(v: string) {
    this.academicYear$.next(v);
  }

  filterClass(v: string) {
    this.classFilter$.next(v);
  }

  search(v: string) {
    this.search$.next(v.trim());
  }

  openAssignments(section: UIClassSection) {
    console.log('Opening assignments for', section);
    this.selectedSection = section;
  }
}
