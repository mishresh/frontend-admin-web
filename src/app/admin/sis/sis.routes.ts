// src/app/admin/sis/sis.routes.ts
import { Routes } from '@angular/router';
import { SisDashboardPage } from './dashboard/pages/sis-dashboard.page';
import { GuardiansListPage } from './guardians/guardians-list.page';
import { GuardianDetailPage } from './guardians/guardian-detail.page';
import { ApplicantsListPage } from './applicants/applicants-list.page';
import { ApplicantDetailPage } from './applicants/applicant-detail.page';
import { SETTINGS_ROUTES } from '../settings/settings.routes';

export const SIS_ROUTES: Routes = [
  { path: '', component: SisDashboardPage },

  /* Students */
  {
    path: 'students',
    loadComponent: () =>
      import('./students/pages/student-directory/student-directory.page').then(
        (m) => m.StudentDirectoryPage,
      ),
  },

  /* ➕ NEW ADMISSION (ADD STUDENT) */
  {
    path: 'students/new',
    loadComponent: () =>
      import('./admission/pages/admission-add.page').then((m) => m.AdmissionAddPage),
  },
  {
    path: 'students/:id',
    loadComponent: () =>
      import('./students/pages/student-profile/student-profile.page').then(
        (m) => m.StudentProfilePage,
      ),
  },
  {
    path: 'students/:id/edit',
    loadComponent: () =>
      import('./admission/pages/admission-edit.page').then((m) => m.AdmissionEditPage),
  },

  {
    path: 'classes/:classId/sections/:sectionId/students',
    loadComponent: () =>
      import('./students/pages/class-students/class-students.page').then(
        (m) => m.ClassStudentsPage,
      ),
  },

  /* Admissions */
  { path: 'applicants', component: ApplicantsListPage },
  { path: 'applicants/:id', component: ApplicantDetailPage },

  /* Guardians */
  { path: 'guardians', component: GuardiansListPage },
  { path: 'guardians/:id', component: GuardianDetailPage },

  /* ================= STAFF ================= */

  {
    path: 'staff',
    loadComponent: () =>
      import('./staff/components/staff-list/staff-list.page').then((m) => m.StaffListPage),
  },

  /* ➕ ADD STAFF */
  {
    path: 'staff/new',
    loadComponent: () =>
      import('./staff/pages/staff-add/staff-add.page').then((m) => m.StaffAddPage),
  },

  /* ✏️ EDIT STAFF */
  {
    path: 'staff/:id/edit',
    loadComponent: () =>
      import('./staff/pages/staff-edit/staff-edit.page').then((m) => m.StaffEditPage),
  },

  /* 👤 STAFF PROFILE (VIEW ONLY / SLIDE-OVER) */
  {
    path: 'staff/:id',
    loadComponent: () =>
      import('./staff/components/staff-profile/staff-profile.page').then((m) => m.StaffProfilePage),
  },

  /* Masters */
  /* ================= CLASSES (ADMIN) ================= */
  {
    path: 'classes',
    loadComponent: () =>
      import('./classes/classes-list/classes-list.page').then((m) => m.ClassesListPage),
  },
  {
    path: 'classes/:id',
    loadComponent: () =>
      import('./classes/class-detail/class-detail.page').then((m) => m.ClassDetailPage),
  },
  /* ================= ACADEMICS (CORE) ================= */
  {
    path: 'academics',
    loadComponent: () => import('./academics/academics.page').then((m) => m.AcademicsPage),
  },
  {
    path: 'academics/student-promotion',
    loadComponent: () =>
      import('./academics/student-promotion/page/student-promotion.page').then(
        (m) => m.StudentPromotionPage,
      ),
  },
  // {
  //   path: 'academics/staff-promotion',
  //   loadComponent: () =>
  //     import('./academics/staff-promotion/page/staff-promotion.page').then(
  //       (m) => m.StaffPromotionPage,
  //     ),
  // },
  {
    path: 'academics/academic-year/rollover',
    loadComponent: () =>
      import('./academics/academic-year-rollover/academic-year-rollover.dialog').then(
        (m) => m.AcademicYearRolloverDialog,
      ),
  },
  {
    path: 'settings/academic-year-lock',
    loadComponent: () =>
      import('../settings/academic-year-lock/academic-year-lock.page').then(
        (m) => m.AcademicYearLockPage,
      ),
  },

  {
    path: 'academics/academic-year/archive',
    loadComponent: () =>
      import('../settings/academic-year-archive/academic-year-archive.page').then(
        (m) => m.AcademicYearArchivePage,
      ),
  },

  /* ✅ Class → Guardians (OPERATIONAL VIEW) */
  {
    path: 'classes/:classId/sections/:sectionId/guardians',
    loadComponent: () =>
      import('./guardians/class-guardians/class-guardians.page').then((m) => m.ClassGuardiansPage),
  },
];
