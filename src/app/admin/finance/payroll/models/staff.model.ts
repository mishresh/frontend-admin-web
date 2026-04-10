/**
 * Staff Model
 * -----------
 * Used by Payroll & HR modules.
 */

export interface Staff {
  id: string;
  name: string;

  role:
    | 'TEACHER'
    | 'ACCOUNTANT'
    | 'CLERK'
    | 'LIBRARIAN'
    | 'PRINCIPAL'
    | 'VICE_PRINCIPAL'
    | 'PEON'
    | 'SECURITY';

  department: 'ACADEMICS' | 'FINANCE' | 'ADMIN' | 'LIBRARY' | 'MANAGEMENT' | 'SUPPORT';

  bankAccountNo: string;
  bankName: string;
  ifscCode: string;

  active: boolean;

  joiningDate: string;
}
