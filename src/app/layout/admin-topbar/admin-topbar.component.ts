import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, NavigationEnd, ActivatedRoute } from '@angular/router';
import { filter } from 'rxjs/operators';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-admin-topbar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './admin-topbar.component.html',
  styleUrls: ['./admin-topbar.component.scss'],
})
export class AdminTopbarComponent implements OnInit {
  pageTitle = 'Dashboard';
  pageSubtitle = '';
  breadcrumb: string[] = [];

  userName = 'Admin';
  role = 'Administrator';

  notificationsCount = 3;
  showNotif = false;

  constructor(
    private auth: AuthService,
    private router: Router,
    private route: ActivatedRoute,
  ) {}

  ngOnInit(): void {
    this.router.events.pipe(filter((e) => e instanceof NavigationEnd)).subscribe(() => {
      const deepest = this.getDeepestRoute(this.route);
      const data = deepest.snapshot.data || {};

      this.pageTitle =
        data['title'] ||
        this.inferTitleFromPath(deepest.snapshot.url.map((s) => s.path).join('/')) ||
        'Dashboard';

      this.pageSubtitle = data['subtitle'] || '';
      this.breadcrumb = this.buildBreadcrumb(deepest);
    });
  }

  /* ================= NAV HELPERS ================= */

  goToNewAdmission(): void {
    this.router.navigate(['/sis/students/new']);
  }

  goToApplicants(): void {
    this.router.navigate(['/sis/applicants']);
  }

  goToDashboard(): void {
    this.router.navigate(['/dashboard']);
  }

  toggleNotif(): void {
    this.showNotif = !this.showNotif;
  }

  logout(): void {
    this.auth.logout();
    this.router.navigate(['/login']);
  }

  /* ================= INTERNAL ================= */

  private getDeepestRoute(route: ActivatedRoute): ActivatedRoute {
    while (route.firstChild) route = route.firstChild;
    return route;
  }

  private inferTitleFromPath(path: string): string {
    const map: Record<string, string> = {
      'sis/students': 'Students',
      'sis/students/new': 'New Admission',
      'sis/applicants': 'Applicants',
      fees: 'Fees & Finance',
      'sis/guardians': 'Guardians',
    };
    return map[path] || this.toTitleCase(path.split('/').pop() || '');
  }

  private toTitleCase(s: string): string {
    return s.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
  }

  private buildBreadcrumb(route: ActivatedRoute): string[] {
    const crumbs: string[] = [];
    let current: ActivatedRoute | null = route.root;

    while (current) {
      const data = current.snapshot.data;
      if (data?.['title']) crumbs.push(data['title']);
      current = current.firstChild;
    }

    return crumbs.slice(-3);
  }
}
