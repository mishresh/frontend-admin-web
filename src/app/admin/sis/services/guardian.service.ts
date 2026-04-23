import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { catchError } from 'rxjs/operators';
import { GuardianModel, GuardianStudentLink } from '../models/guardian.model';

@Injectable({ providedIn: 'root' })
export class GuardiansService {
  private apiBase = 'http://localhost:3000/api';
  private store = new BehaviorSubject<GuardianModel[]>([
    {
      id: 'g1',
      name: 'Rohit Sharma',
      mobile: '9876543210',
      portalAccess: true,
      status: 'ACTIVE',
      notes: 'Single parent. Pickup allowed till 2 PM only.',
      students: [
        {
          studentId: 's1',
          studentName: 'Aarav Sharma',
          admissionNo: 'ADM001',
          classSection: 'I-A',
          relation: 'FATHER',
          isPrimary: true,
          emergencyContact: true,
          pickupAllowed: true,
          feeResponsible: true,
          academicResponsible: true,
        },
      ],
      createdAt: '2026-01-01',
      updatedAt: '2026-01-10',
    },

    {
      id: 'g2',
      name: 'Neha Sharma',
      mobile: '9123456789',
      portalAccess: true,
      status: 'ACTIVE',
      students: [
        {
          studentId: 's1',
          studentName: 'Aarav Sharma',
          admissionNo: 'ADM001',
          classSection: 'I-A',
          relation: 'MOTHER',
          isPrimary: false,
          emergencyContact: false,
          pickupAllowed: true,
          feeResponsible: false,
          academicResponsible: false,
        },
      ],
      createdAt: '2026-01-01',
      updatedAt: '2026-01-10',
    },

    {
      id: 'g3',
      name: 'Amit Verma',
      mobile: '9988776655',
      portalAccess: true,
      status: 'ACTIVE',
      notes: 'Guardian for two siblings',
      students: [
        {
          studentId: 's2',
          studentName: 'Riya Verma',
          admissionNo: 'ADM045',
          classSection: 'III-B',
          relation: 'FATHER',
          isPrimary: true,
          emergencyContact: true,
          pickupAllowed: true,
          feeResponsible: true,
          academicResponsible: true,
        },
        {
          studentId: 's3',
          studentName: 'Arjun Verma',
          admissionNo: 'ADM046',
          classSection: 'I-C',
          relation: 'FATHER',
          isPrimary: true,
          emergencyContact: true,
          pickupAllowed: true,
          feeResponsible: true,
          academicResponsible: true,
        },
      ],
      createdAt: '2026-01-03',
      updatedAt: '2026-01-11',
    },

    {
      id: 'g4',
      name: 'Sunita Devi',
      mobile: '9012345678',
      portalAccess: false,
      status: 'ACTIVE',
      notes: 'Emergency contact only',
      students: [
        {
          studentId: 's4',
          studentName: 'Kunal Singh',
          admissionNo: 'ADM078',
          classSection: 'V-A',
          relation: 'OTHER',
          isPrimary: false,
          emergencyContact: true,
          pickupAllowed: false,
          feeResponsible: false,
          academicResponsible: false,
        },
      ],
      createdAt: '2026-01-05',
      updatedAt: '2026-01-12',
    },

    {
      id: 'g5',
      name: 'Rakesh Patel',
      mobile: '9090909090',
      portalAccess: false,
      status: 'INACTIVE',
      notes: 'Moved abroad. Portal disabled.',
      students: [
        {
          studentId: 's5',
          studentName: 'Mehul Patel',
          admissionNo: 'ADM120',
          classSection: 'IV-B',
          relation: 'FATHER',
          isPrimary: false,
          emergencyContact: false,
          pickupAllowed: false,
          feeResponsible: false,
          academicResponsible: false,
        },
      ],
      createdAt: '2025-12-20',
      updatedAt: '2026-01-02',
    },

    {
      id: 'g6',
      name: 'Pooja Mehta',
      mobile: '9345678123',
      portalAccess: true,
      status: 'ACTIVE',
      students: [
        {
          studentId: 's6',
          studentName: 'Ishaan Mehta',
          admissionNo: 'ADM150',
          classSection: 'II-A',
          relation: 'MOTHER',
          isPrimary: true,
          emergencyContact: true,
          pickupAllowed: true,
          feeResponsible: false,
          academicResponsible: true,
        },
      ],
      createdAt: '2026-01-08',
      updatedAt: '2026-01-14',
    },
  ]);

  list() {
    return this.store.asObservable();
  }

  constructor(private http: HttpClient) {}

  /**
   * Fetch guardians from backend API
   */
  getGuardiansFromAPI(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiBase}/guardians`).pipe(
      catchError((err) => {
        console.error('❌ Failed to fetch guardians from API:', err);
        return of([]);
      }),
    );
  }

  getById(id: string) {
    return this.store.value.find((g) => g.id === id)!;
  }

  updateGuardian(id: string, patch: Partial<GuardianModel>) {
    this.store.next(this.store.value.map((g) => (g.id === id ? { ...g, ...patch } : g)));
  }

  linkStudent(guardianId: string, link: GuardianStudentLink) {
    this.updateGuardian(guardianId, {
      students: [...this.getById(guardianId).students, link],
    });
  }

  updateStudentPermission(
    guardianId: string,
    studentId: string,
    patch: Partial<GuardianStudentLink>
  ) {
    this.updateGuardian(guardianId, {
      students: this.getById(guardianId).students.map((s) =>
        s.studentId === studentId ? { ...s, ...patch } : s
      ),
    });
  }
}
