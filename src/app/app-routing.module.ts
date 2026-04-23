import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { LoginComponent } from './auth/login/login.component';
import { AuthGuard } from './core/guards/auth.guard';
import { AdminLayoutComponent } from './layout/admin-layout/admin-layout.component';

/* ===== ERP DASHBOARD ===== */
import { DashboardPage } from './admin/dashboard/pages/dashboard.page';

const routes: Routes = [
  /* ================= AUTH ================= */
  { path: 'login', component: LoginComponent },

  /* ================= ADMIN APP ================= */
  {
    path: '',
    component: AdminLayoutComponent,
    canActivate: [AuthGuard],
    children: [
      /* 🔵 ERP DASHBOARD (GLOBAL) */
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: DashboardPage },

      /* 🟣 SIS MODULE */
      {
        path: 'sis',
        loadChildren: () => import('./admin/sis/sis.module').then((m) => m.SisModule),
      },

      /* 🟢 FEES & FINANCE MODULE (✅ REQUIRED) */
      {
        path: 'finance',
        loadChildren: () => import('./admin/finance/finance.module').then((m) => m.FinanceModule),
      },

      /* 🔐 SAFETY REDIRECTS (OLD URLS) */
      { path: 'students', redirectTo: 'sis/students', pathMatch: 'full' },
      { path: 'school-config', redirectTo: 'dashboard', pathMatch: 'full' },
    ],
  },

  /* ================= FALLBACK ================= */
  { path: '**', redirectTo: '' },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
