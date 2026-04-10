export interface ClassTeacher {
  id: string;
  name: string;
  mobile?: string;
  photoUrl?: string;
}

/**
 * READ-ONLY snapshot for class assignments
 * (derived from staff assignments, not owned by class)
 */
export interface SubjectTeacherAssignment {
  subject: string;
  teacherId: string;
  teacherName: string;
}

export interface ClassMeta {
  id: string;
  className: string; // e.g. "5"
  section: string; // e.g. "A"
  academicYear: string;

  /** Class teacher (single, optional) */
  classTeacher?: ClassTeacher;

  /** Subject teacher snapshot (read-only) */
  subjectTeachers?: SubjectTeacherAssignment[];

  /** Student strength */
  strength: number;

  presentToday?: number;
  absentToday?: number;
}
