import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class FeeInvoiceService {
  createAdmissionInvoice(studentId: string) {
    console.log('💰 Fee invoice generated for student:', studentId);
  }
}
