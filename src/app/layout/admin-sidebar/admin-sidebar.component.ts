import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

interface MenuItem {
  label: string;
  path: string;
}

@Component({
  selector: 'app-admin-sidebar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './admin-sidebar.component.html',
  styleUrls: ['./admin-sidebar.component.scss'],
})
export class AdminSidebarComponent {
  menu: MenuItem[] = [
    /* ===== ERP ===== */
    { label: 'Dashboard', path: '/dashboard' },

    /* ===== SIS ===== */
    { label: 'SIS Dashboard', path: '/sis' },
    { label: 'Students', path: '/sis/students' },
    { label: 'New Admission', path: '/sis/students/new' },
    { label: 'Applicants', path: '/sis/applicants' },
    { label: 'Guardians', path: '/sis/guardians' },
    { label: 'Classes', path: '/sis/classes' },

    /* ===== ACADEMICS ===== */
    { label: 'Academics', path: '/sis/academics' },

    /* ===== FINANCE ===== */
    { label: 'Fee Structures', path: '/finance/fees' },
    { label: 'Fee Demand', path: '/finance/feedemand' },
    { label: 'Payments', path: '/finance/payments' },
    { label: 'Cashier', path: '/finance/cashier' },
    { label: 'Reconciliation', path: '/finance/reconciliation' },
    { label: 'Refunds', path: '/finance/refunds' },
    { label: 'Reports', path: '/finance/reports' },

    /* ===== PAYROLL (STAFF) ===== */
    { label: 'Payroll Dashboard', path: '/finance/payroll' },
    { label: 'Pay Scales', path: '/finance/payroll/pay-scale' },
  ];
}
