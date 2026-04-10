// import { Injectable } from '@angular/core';
// import { Observable, of } from 'rxjs';
// import { Payment } from '../models/payment.model';

// /* =========================
//  * FILTER CONTRACT
//  * ========================= */
// export interface CashierFilters {
//   academicYear: string;
//   className: string;
//   sectionName: string;
//   status?: 'PENDING' | 'PARTIAL' | 'PAID';

//   /** Unified search:
//    * student name / admission no / guardian / mobile / receipt
//    */
//   search?: string;

//   /** Pagination (UI-level for now) */
//   limit?: number;
//   offset?: number;
// }

// @Injectable({ providedIn: 'root' })
// export class CashierService {
//   /**
//    * TEMP in-memory store
//    * (Later this will come from FeeDemand + Payment API)
//    */
//   private payments: Payment[] = [];

//   /* =========================
//    * CORE FETCH (USED BY CASHIER UI)
//    * ========================= */
//   getFilteredFees(filters: CashierFilters): Observable<Payment[]> {
//     let data = [...this.payments];

//     /* ===== CLASS FILTER ===== */
//     if (filters.className !== 'ALL') {
//       data = data.filter((p) => p.className === filters.className);
//     }

//     /* ===== SECTION FILTER ===== */
//     if (filters.sectionName !== 'ALL') {
//       data = data.filter((p) => p.sectionName === filters.sectionName);
//     }

//     /* ===== STATUS FILTER =====
//      * Mapping payment → fee status (TEMP LOGIC)
//      */
//     if (filters.status) {
//       data = data.filter((p) => {
//         if (filters.status === 'PAID') return p.status === 'SUCCESS';
//         if (filters.status === 'PENDING') return p.status === 'PENDING';
//         if (filters.status === 'PARTIAL') return p.status === 'FAILED';
//         return true;
//       });
//     }

//     /* ===== SEARCH ===== */
//     if (filters.search) {
//       const q = filters.search.toLowerCase();

//       data = data.filter(
//         (p) =>
//           p.studentName.toLowerCase().includes(q) ||
//           p.guardianName.toLowerCase().includes(q) ||
//           p.receiptNo.toLowerCase().includes(q) ||
//           p.studentId.toLowerCase().includes(q) ||
//           (p.guardianMobile ?? '').includes(q),
//       );
//     }

//     /* ===== PAGINATION ===== */
//     const start = filters.offset ?? 0;
//     const end = start + (filters.limit ?? 10);

//     return of(data.slice(start, end));
//   }

//   /* =========================
//    * BASIC PAYMENT OPS
//    * ========================= */

//   list(): Observable<Payment[]> {
//     return of(this.payments);
//   }

//   getById(id: string): Observable<Payment | undefined> {
//     return of(this.payments.find((p) => p.id === id));
//   }

//   create(data: Payment): Observable<Payment> {
//     this.payments.push(data);
//     return of(data);
//   }

//   update(id: string, data: Payment): Observable<Payment> {
//     const idx = this.payments.findIndex((p) => p.id === id);
//     if (idx !== -1) {
//       this.payments[idx] = data;
//     }
//     return of(data);
//   }
// }
