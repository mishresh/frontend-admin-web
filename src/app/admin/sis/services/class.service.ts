// src/app/admin/sis/classes/services/class.service.ts

import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { catchError } from 'rxjs/operators';
import { ClassMeta } from '../models/class.model';
import { RosterStudent } from '../models/class-roster.model';

@Injectable({ providedIn: 'root' })
export class ClassService {
  private apiBase = 'http://localhost:3000';
  // =====================================================
  // CLASSES — MASTER LIST
  // =====================================================
  private classes$ = new BehaviorSubject<ClassMeta[]>([
    {
      id: 'nursery-a-2025',
      className: 'Nursery',
      section: 'A',
      academicYear: '2025-26',
      classTeacher: { id: 't-201', name: 'Ms. Poonam Verma', mobile: '9876500001' },
      strength: 28,
      presentToday: 26,
      absentToday: 2,
    },

    {
      id: 'lkg-a-2025',
      className: 'LKG',
      section: 'A',
      academicYear: '2025-26',
      classTeacher: { id: 't-202', name: 'Ms. Ritu Saxena', mobile: '9876500002' },
      strength: 30,
      presentToday: 29,
      absentToday: 1,
    },

    {
      id: 'ukg-a-2025',
      className: 'UKG',
      section: 'A',
      academicYear: '2025-26',
      classTeacher: { id: 't-203', name: 'Ms. Shalini Gupta', mobile: '9876500003' },
      strength: 32,
      presentToday: 31,
      absentToday: 1,
    },

    {
      id: 'class-1-a-2025',
      className: '1',
      section: 'A',
      academicYear: '2025-26',
      classTeacher: { id: 't-204', name: 'Mrs. Neelam Sharma', mobile: '9876543210' },
      strength: 35,
      presentToday: 33,
      absentToday: 2,
    },

    {
      id: 'class-2-a-2025',
      className: '2',
      section: 'A',
      academicYear: '2025-26',
      classTeacher: { id: 't-205', name: 'Mrs. Sunita Mishra', mobile: '9876500005' },
      strength: 36,
      presentToday: 35,
      absentToday: 1,
    },

    {
      id: 'class-3-a-2025',
      className: '3',
      section: 'A',
      academicYear: '2025-26',
      classTeacher: { id: 't-206', name: 'Mr. Ashok Kumar', mobile: '9876500006' },
      strength: 34,
      presentToday: 32,
      absentToday: 2,
    },

    {
      id: 'class-4-a-2025',
      className: '4',
      section: 'A',
      academicYear: '2025-26',
      classTeacher: { id: 't-207', name: 'Mrs. Anjali Singh', mobile: '9876500007' },
      strength: 38,
      presentToday: 36,
      absentToday: 2,
    },

    {
      id: 'class-5-a-2025',
      className: '5',
      section: 'A',
      academicYear: '2025-26',
      classTeacher: { id: 't-208', name: 'Mr. Amit Joshi', mobile: '9123456789' },
      strength: 40,
      presentToday: 38,
      absentToday: 2,
    },

    {
      id: 'class-6-a-2025',
      className: '6',
      section: 'A',
      academicYear: '2025-26',
      classTeacher: { id: 't-209', name: 'Mrs. Kavita Pandey', mobile: '9876500009' },
      strength: 42,
      presentToday: 41,
      absentToday: 1,
    },

    {
      id: 'class-7-a-2025',
      className: '7',
      section: 'A',
      academicYear: '2025-26',
      classTeacher: { id: 't-210', name: 'Mr. Rajesh Yadav', mobile: '9876500010' },
      strength: 44,
      presentToday: 43,
      absentToday: 1,
    },

    {
      id: 'class-8-a-2025',
      className: '8',
      section: 'A',
      academicYear: '2025-26',
      classTeacher: { id: 't-211', name: 'Mrs. Seema Chaturvedi', mobile: '9876500011' },
      strength: 45,
      presentToday: 44,
      absentToday: 1,
    },

    {
      id: 'class-9-a-2025',
      className: '9',
      section: 'A',
      academicYear: '2025-26',
      classTeacher: { id: 't-212', name: 'Mr. Suresh Malhotra', mobile: '9876500012' },
      strength: 46,
      presentToday: 45,
      absentToday: 1,
    },

    {
      id: 'class-10-a-2025',
      className: '10',
      section: 'A',
      academicYear: '2025-26',
      classTeacher: { id: 't-213', name: 'Mrs. Nandini Iyer', mobile: '9876500013' },
      strength: 48,
      presentToday: 46,
      absentToday: 2,
    },
  ]);

  // =====================================================
  // ROSTERS — DUMMY STUDENTS FOR ALL CLASSES
  // =====================================================
  private rosters: Record<string, RosterStudent[]> = {};

  constructor(private http: HttpClient) {
    this.generateAllRosters();
  }

  private generateAllRosters() {
    this.classes$.value.forEach((cls) => {
      const count = cls.strength;
      this.rosters[cls.id] = Array.from({ length: count }).map((_, i) => ({
        id: `${cls.id}-s-${i + 1}`,
        admissionNo: `ADM-${cls.className}${cls.section}-${1000 + i}`,
        studentName: this.fakeStudentName(i),
        gender: i % 2 === 0 ? 'MALE' : 'FEMALE',
        dob: `201${(i % 5) + 3}-0${(i % 9) + 1}-15`,
        rollNo: String(i + 1),
        primaryGuardian: {
          id: `g-${cls.id}-${i + 1}`,
          name: this.fakeGuardianName(i),
          mobile: `98${Math.floor(10000000 + Math.random() * 89999999)}`,
        },
        tags: i % 7 === 0 ? ['EMERGENCY'] : i % 5 === 0 ? ['PICKUP'] : [],
        attendanceToday: i % 11 === 0 ? 'A' : 'P',
        feeStatus: i % 9 === 0 ? 'DUE' : 'OK',
        docsPending: i % 6 === 0 ? 1 : 0,
      }));
    });
  }

  private fakeStudentName(i: number): string {
    const first = ['Aarav', 'Anaya', 'Vihaan', 'Isha', 'Arjun', 'Riya', 'Kabir', 'Meera'];
    const last = ['Sharma', 'Singh', 'Verma', 'Gupta', 'Mehta', 'Patel', 'Iyer'];
    return `${first[i % first.length]} ${last[i % last.length]}`;
  }

  private fakeGuardianName(i: number): string {
    const names = ['Rohit', 'Sunita', 'Amit', 'Neha', 'Rajesh', 'Pooja', 'Suresh'];
    return `${names[i % names.length]} ${['Sharma', 'Singh', 'Verma'][i % 3]}`;
  }

  // =====================================================
  // ADMISSION FORM APIS (CLASS & SECTION DROPDOWNS)
  // =====================================================

  /**
   * Fetch all classes from API
   * GET http://localhost:3000/api/classes
   */
  getClassesForAdmission(): Observable<any[]> {
    console.log('🔌 ClassService.getClassesForAdmission() called - fetching from:', `${this.apiBase}/api/classes`);
    return this.http.get<any[]>(`${this.apiBase}/api/classes`).pipe(
      catchError((err: any) => {
        console.error('🔴 ClassService Error - Failed to fetch classes:', {
          status: err.status,
          statusText: err.statusText,
          message: err.message,
          url: err.url,
          error: err.error
        });
        // Throw error instead of returning empty array so component can handle it
        throw err;
      })
    );
  }

  /**
   * Fetch sections for a specific class
   * GET http://localhost:3000/api/sections?classId={{classId}}
   */
  getSectionsByClassId(classId: string): Observable<any[]> {
    console.log('🔌 ClassService.getSectionsByClassId() called with classId:', classId);
    return this.http.get<any[]>(`${this.apiBase}/api/sections`, {
      params: { classId }
    }).pipe(
      catchError((err: any) => {
        console.error(`🔴 ClassService Error - Failed to fetch sections for classId ${classId}:`, {
          status: err.status,
          statusText: err.statusText,
          message: err.message,
          url: err.url,
          error: err.error
        });
        // Throw error instead of returning empty array so component can handle it
        throw err;
      })
    );
  }

  // =====================================================
  // PUBLIC API (UNCHANGED)
  // =====================================================
  listClasses(): Observable<ClassMeta[]> {
    return this.classes$.asObservable();
  }

  getClassById(id: string): Observable<ClassMeta | undefined> {
    return of(this.classes$.value.find((c) => c.id === id));
  }

  getRosterForClass(classId: string): Observable<RosterStudent[]> {
    return of(this.rosters[classId] ?? []);
  }

  assignTeacher(classId: string, teacher: ClassMeta['classTeacher']) {
    this.classes$.next(
      this.classes$.value.map((c) => (c.id === classId ? { ...c, classTeacher: teacher } : c))
    );
    return of(true);
  }

  updateAttendance(classId: string, records: { studentId: string; status: 'P' | 'A' }[]) {
    const roster = this.rosters[classId] ?? [];
    records.forEach((r) => {
      const s = roster.find((x) => x.id === r.studentId);
      if (s) s.attendanceToday = r.status;
    });
    return of(true);
  }

  // =====================================================
  // CLASS RESOLUTION (STAFF → CLASS NAVIGATION)
  // =====================================================
  resolveClassId(className: string, section: string, academicYear: string): string | null {
    const cls = this.classes$.value.find(
      (c) => c.className === className && c.section === section && c.academicYear === academicYear
    );
    return cls?.id ?? null;
  }
}
