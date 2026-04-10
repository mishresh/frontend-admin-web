import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Staff } from '../models/staff.model';

@Injectable({ providedIn: 'root' })
export class StaffService {
  private staff: Staff[] = [
    {
      id: 'STF-001',
      name: 'Ramesh Kumar',
      role: 'TEACHER',
      department: 'ACADEMICS',
      bankAccountNo: '123456789012',
      bankName: 'State Bank of India',
      ifscCode: 'SBIN0000123',
      active: true,
      joiningDate: '2019-06-15',
    },
    {
      id: 'STF-002',
      name: 'Anita Sharma',
      role: 'ACCOUNTANT',
      department: 'FINANCE',
      bankAccountNo: '998877665544',
      bankName: 'HDFC Bank',
      ifscCode: 'HDFC0000456',
      active: true,
      joiningDate: '2018-04-10',
    },
    {
      id: 'STF-003',
      name: 'Suresh Verma',
      role: 'PRINCIPAL',
      department: 'MANAGEMENT',
      bankAccountNo: '456712349876',
      bankName: 'ICICI Bank',
      ifscCode: 'ICIC0000789',
      active: true,
      joiningDate: '2015-07-01',
    },
    {
      id: 'STF-004',
      name: 'Neha Singh',
      role: 'VICE_PRINCIPAL',
      department: 'MANAGEMENT',
      bankAccountNo: '789012345678',
      bankName: 'Axis Bank',
      ifscCode: 'UTIB0000123',
      active: true,
      joiningDate: '2016-08-20',
    },
    {
      id: 'STF-005',
      name: 'Pankaj Mishra',
      role: 'TEACHER',
      department: 'ACADEMICS',
      bankAccountNo: '567890123456',
      bankName: 'Punjab National Bank',
      ifscCode: 'PUNB0000345',
      active: true,
      joiningDate: '2020-01-12',
    },
    {
      id: 'STF-006',
      name: 'Sunita Gupta',
      role: 'LIBRARIAN',
      department: 'LIBRARY',
      bankAccountNo: '890123456789',
      bankName: 'Canara Bank',
      ifscCode: 'CNRB0000567',
      active: true,
      joiningDate: '2017-09-05',
    },
    {
      id: 'STF-007',
      name: 'Rajesh Yadav',
      role: 'CLERK',
      department: 'ADMIN',
      bankAccountNo: '234567890123',
      bankName: 'Union Bank of India',
      ifscCode: 'UBIN0000678',
      active: true,
      joiningDate: '2021-03-18',
    },
    {
      id: 'STF-008',
      name: 'Asha Devi',
      role: 'PEON',
      department: 'SUPPORT',
      bankAccountNo: '345678901234',
      bankName: 'Bank of Baroda',
      ifscCode: 'BARB0000890',
      active: true,
      joiningDate: '2019-11-25',
    },
    {
      id: 'STF-009',
      name: 'Vikram Singh',
      role: 'SECURITY',
      department: 'SUPPORT',
      bankAccountNo: '901234567890',
      bankName: 'IDBI Bank',
      ifscCode: 'IBKL0000456',
      active: true,
      joiningDate: '2022-02-10',
    },
    {
      id: 'STF-010',
      name: 'Kavita Joshi',
      role: 'TEACHER',
      department: 'ACADEMICS',
      bankAccountNo: '112233445566',
      bankName: 'Yes Bank',
      ifscCode: 'YESB0000123',
      active: false, // resigned staff
      joiningDate: '2016-05-01',
    },
  ];

  /* ================= LIST ================= */

  list(): Observable<Staff[]> {
    return of(this.staff);
  }

  /* ================= GET BY ID ================= */

  getById(id: string): Observable<Staff | undefined> {
    return of(this.staff.find((s) => s.id === id));
  }

  /* ================= ACTIVE STAFF ONLY ================= */

  listActive(): Observable<Staff[]> {
    return of(this.staff.filter((s) => s.active));
  }
}
