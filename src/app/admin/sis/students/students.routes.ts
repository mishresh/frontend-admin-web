import { Routes } from '@angular/router';
import { StudentDirectoryPage } from './pages/student-directory/student-directory.page';
import { ClassStudentsPage } from './pages/class-students/class-students.page';
import { StudentProfilePage } from './pages/student-profile/student-profile.page';

export const STUDENTS_ROUTES: Routes = [
  { path: '', component: StudentDirectoryPage },
  { path: 'class', component: ClassStudentsPage },
  { path: ':id', component: StudentProfilePage },
];
