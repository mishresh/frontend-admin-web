import { GuardianModel } from '../models/guardian.model';

export function filterGuardiansByClass(
  guardians: GuardianModel[],
  classId?: string,
  sectionId?: string
): GuardianModel[] {
  if (!classId) return guardians;

  const classSection = sectionId ? `${classId}-${sectionId}` : null;

  return guardians
    .map((g) => ({
      ...g,
      students: g.students.filter((s) =>
        classSection ? s.classSection === classSection : s.classSection?.startsWith(classId)
      ),
    }))
    .filter((g) => g.students.length > 0);
}

export function hasRole(guardian: GuardianModel, role: 'emergency' | 'pickup' | 'fee'): boolean {
  return guardian.students.some((s) => {
    if (role === 'emergency') return s.emergencyContact;
    if (role === 'pickup') return s.pickupAllowed;
    if (role === 'fee') return s.feeResponsible;
    return false;
  });
}
