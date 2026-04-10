import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { FeeService } from '../../services/fee.service';
import { FeeStructure } from '../../models/fee-structure.model';

@Component({
  selector: 'app-fee-structure-list-page',
  templateUrl: './fee-structure-list.page.html',
  styleUrls: ['./fee-structure-list.page.scss'],
})
export class FeeStructureListPage implements OnInit {
  allStructures: FeeStructure[] = [];
  filteredStructures: FeeStructure[] = [];

  academicYears = ['2024-25', '2025-26'];
  classes = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'];

  selectedYear = '';
  selectedClass = '';

  loading = false;

  constructor(
    private feeService: FeeService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  private load(): void {
    this.loading = true;
    this.feeService.list().subscribe((data) => {
      this.allStructures = data;
      this.applyFilters();
      this.loading = false;
    });
  }

  applyFilters(): void {
    this.filteredStructures = this.allStructures.filter((fs) => {
      const yearOk = !this.selectedYear || fs.academicYear === this.selectedYear;
      const classOk = !this.selectedClass || fs.applicableClasses.includes(this.selectedClass);
      return yearOk && classOk;
    });
  }

  create(): void {
    this.router.navigate(['/finance/fees/new']);
  }

  edit(fs: FeeStructure): void {
    if (fs.status === 'ACTIVE') return;
    this.router.navigate(['/finance/fees', fs.id]);
  }

  clone(fs: FeeStructure): void {
    this.feeService.clone(fs).subscribe(() => this.load());
  }

  archive(fs: FeeStructure): void {
    if (!confirm(`Archive "${fs.name}"?\n\nThis will prevent future use.`)) return;
    this.feeService.archive(fs).subscribe(() => this.load());
  }

  totalAmount(fs: FeeStructure): number {
    return fs.components.reduce((sum, c) => sum + c.amount, 0);
  }

  isLocked(fs: FeeStructure): boolean {
    return fs.status === 'ACTIVE';
  }
}
