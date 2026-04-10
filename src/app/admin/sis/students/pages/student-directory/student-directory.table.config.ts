export interface StudentTableColumn {
  key: string;
  label: string;
  width?: string;
  sortable?: boolean;
  visible?: boolean;
  locked?: boolean;
}

export const STUDENT_TABLE_COLUMNS: StudentTableColumn[] = [
  { key: 'select', label: '', width: '40px', locked: true },
  { key: 'name', label: 'Student Name', width: '22%', sortable: true, visible: true },
  { key: 'admissionNo', label: 'Admission No', width: '14%', sortable: true, visible: true },
  { key: 'class', label: 'Class', width: '12%', sortable: true, visible: true },
  { key: 'guardian', label: 'Primary Guardian', width: '18%', visible: true },
  { key: 'status', label: 'Status', width: '10%', sortable: true, visible: true },
  { key: 'actions', label: '', width: '8%', locked: true },
];

export const PAGE_SIZE = 20;
