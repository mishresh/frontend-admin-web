import { Routes } from '@angular/router';

export const SETTINGS_ROUTES: Routes = [
  {
    path: 'academic-year-lock',
    loadComponent: () =>
      import('./academic-year-lock/academic-year-lock.page').then((m) => m.AcademicYearLockPage),
  },
  {
    path: 'academic-year-archive',
    loadComponent: () =>
      import('./academic-year-archive/academic-year-archive.page').then(
        (m) => m.AcademicYearArchivePage,
      ),
  },
  {
    path: 'audit-log',
    loadComponent: () => import('./audit-log/audit-log.page').then((m) => m.AuditLogPage),
  },
];
