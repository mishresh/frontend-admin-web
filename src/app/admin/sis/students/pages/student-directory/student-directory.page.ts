// src/app/admin/sis/students/pages/student-directory/student-directory.page.ts

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { BehaviorSubject, combineLatest, Observable, of } from 'rxjs';
import { catchError, map, switchMap } from 'rxjs/operators';
import { trigger, state, style, transition, animate } from '@angular/animations';

import { StudentService } from '../../../services/student.service';
import { StudentQueryService } from '../../../services/student-query.service';
import { StudentModel } from '../../../models/student.model';
import {
  STUDENT_TABLE_COLUMNS,
  StudentTableColumn,
  PAGE_SIZE,
} from './student-directory.table.config';

type SortDir = 'asc' | 'desc' | null;

@Component({
  standalone: true,
  selector: 'student-directory-page',
  imports: [CommonModule, RouterModule],
  templateUrl: './student-directory.page.html',
  styleUrls: ['./student-directory.page.scss'],
  animations: [
    trigger('colVisibility', [
      state(
        'shown',
        style({
          opacity: 1,
          width: '*',
          padding: '*',
        }),
      ),
      state(
        'hidden',
        style({
          opacity: 0,
          width: '0px',
          padding: '0px',
        }),
      ),
      transition('shown <=> hidden', animate('160ms ease-in-out')),
    ]),
  ],
})
export class StudentDirectoryPage {
  /* ================= FILTER STATE ================= */

  private search$ = new BehaviorSubject<string>('');
  private class$ = new BehaviorSubject<string | null>(null);
  private section$ = new BehaviorSubject<string | null>(null);
  private status$ = new BehaviorSubject<string | null>(null);

  /* ================= PAGINATION ================= */

  private page$ = new BehaviorSubject<number>(1);
  readonly pageSize = PAGE_SIZE;

  get page(): number {
    return this.page$.value;
  }

  /* ================= SORTING ================= */

  private sortKey$ = new BehaviorSubject<string | null>(null);
  private sortDir$ = new BehaviorSubject<SortDir>(null);

  get sortKey(): string | null {
    return this.sortKey$.value;
  }

  get sortDir(): SortDir {
    return this.sortDir$.value;
  }

  /* ================= SELECTION ================= */

  selected = new Set<string>();

  /* ================= COLUMNS ================= */

  private readonly defaultColumns: StudentTableColumn[] = structuredClone(STUDENT_TABLE_COLUMNS);

  columns: StudentTableColumn[] = structuredClone(STUDENT_TABLE_COLUMNS);

  /* ================= DATA ================= */

  private studentPage$ = new BehaviorSubject<StudentModel[]>([]);
  private totalRecords$ = new BehaviorSubject<number>(0);
  private loading$ = new BehaviorSubject<boolean>(false);
  private error$ = new BehaviorSubject<string | null>(null);

  students$!: Observable<StudentModel[]>;
  total$!: Observable<number>;
  totalPages$!: Observable<number>;
  loadingState$ = this.loading$.asObservable();
  errorMessage$ = this.error$.asObservable();

  /* ================= UI DATA ================= */

  classes = [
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

  sections = ['A', 'B', 'C', 'D'];

  /* ================= CONSTRUCTOR ================= */

  constructor(
    private studentService: StudentService,
    private query: StudentQueryService,
  ) {
    const pageResponse$ = this.page$.pipe(
      switchMap((page) => {
        this.loading$.next(true);
        this.error$.next(null);

        return this.studentService.getStudents(page, this.pageSize).pipe(
          catchError((error) => {
            this.error$.next('Unable to load students. Please try again.');
            this.studentPage$.next([]);
            this.totalRecords$.next(0);
            this.loading$.next(false);
            return of({ items: [] as StudentModel[], total: 0, page, size: this.pageSize });
          }),
        );
      }),
    );

    pageResponse$.subscribe((response) => {
      this.studentPage$.next(response.items);
      this.totalRecords$.next(response.total);
      this.loading$.next(false);
    });

    const filtered$ = combineLatest([
      this.studentPage$.asObservable(),
      this.search$,
      this.class$,
      this.section$,
      this.status$,
    ]).pipe(
      map(([list, search, cls, sec, status]) =>
        this.query.filter(list, search, cls ?? undefined, sec ?? undefined, status ?? undefined),
      ),
    );

    this.total$ = this.totalRecords$.asObservable();

    this.totalPages$ = this.total$.pipe(
      map((total) => Math.max(1, Math.ceil(total / this.pageSize))),
    );

    this.students$ = combineLatest([filtered$, this.sortKey$, this.sortDir$]).pipe(
      map(([list, sortKey, sortDir]) => {
        let data = [...list];

        if (sortKey && sortDir) {
          data.sort((a, b) => {
            const av = this.resolve(a, sortKey);
            const bv = this.resolve(b, sortKey);

            return sortDir === 'asc'
              ? String(av).localeCompare(String(bv))
              : String(bv).localeCompare(String(av));
          });
        }

        return data;
      }),
    );
  }

  /* ================= FILTER HANDLERS ================= */

  onSearch(v: string) {
    this.page$.next(1);
    this.search$.next(v.toLowerCase());
  }

  setClass(v: string) {
    this.page$.next(1);
    this.class$.next(v || null);
  }

  setSection(v: string) {
    this.page$.next(1);
    this.section$.next(v || null);
  }

  setStatus(v: string) {
    this.page$.next(1);
    this.status$.next(v || null);
  }

  /* ================= SORT HANDLER ================= */

  toggleSort(c: StudentTableColumn) {
    if (!c.sortable) return;

    if (this.sortKey$.value !== c.key) {
      this.sortKey$.next(c.key);
      this.sortDir$.next('asc');
      return;
    }

    // cycle: asc → desc → none
    if (this.sortDir$.value === 'asc') {
      this.sortDir$.next('desc');
    } else if (this.sortDir$.value === 'desc') {
      this.sortDir$.next(null);
      this.sortKey$.next(null);
    } else {
      this.sortDir$.next('asc');
    }
  }

  /* ================= SELECTION ================= */

  toggleAll(list: StudentModel[], checked: boolean) {
    list.forEach((s) => (checked ? this.selected.add(s.id) : this.selected.delete(s.id)));
  }

  toggleOne(id: string, checked: boolean) {
    checked ? this.selected.add(id) : this.selected.delete(id);
  }

  clearSelection() {
    this.selected.clear();
  }

  /* ================= COLUMN VISIBILITY ================= */

  toggleColumn(c: StudentTableColumn) {
    if (!c.locked) {
      c.visible = !c.visible;
    }
  }

  resetColumns() {
    this.columns = structuredClone(this.defaultColumns);
  }

  /* ================= PAGINATION ================= */

  prevPage() {
    if (this.page$.value > 1) {
      this.page$.next(this.page$.value - 1);
    }
  }

  nextPage(totalPages: number) {
    if (this.page$.value < totalPages) {
      this.page$.next(this.page$.value + 1);
    }
  }

  /* ================= HELPERS ================= */

  resolve(s: StudentModel, key: string): any {
    switch (key) {
      case 'name':
        return `${s.firstName} ${s.lastName}`;
      case 'class':
        return `${s.classId}-${s.sectionId}`;
      case 'guardian':
        return s.primaryGuardian?.name || '-';
      default:
        return (s as any)[key];
    }
  }
}
