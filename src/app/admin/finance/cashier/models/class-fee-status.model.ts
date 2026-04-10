export interface ClassFeeStatus {
  studentId: string;
  studentName: string;
  admissionNo: string;

  className: string;
  sectionName: string;

  guardianName: string;
  guardianMobile: string;

  totalAmount: number;
  paidAmount: number;
  pendingAmount: number;

  status: 'PENDING' | 'PARTIAL' | 'PAID';
}
