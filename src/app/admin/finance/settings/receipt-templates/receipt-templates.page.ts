import { Component, OnInit } from '@angular/core';

interface ReceiptTemplate {
  id: string;
  name: string;
  headerText: string;
  footerText: string;
  logoPosition: 'LEFT' | 'CENTER' | 'RIGHT';
  isDefault: boolean;
}

@Component({
  selector: 'app-receipt-templates-page',
  templateUrl: './receipt-templates.page.html',
  styleUrls: ['./receipt-templates.page.scss'],
})
export class ReceiptTemplatesPage implements OnInit {
  templates: ReceiptTemplate[] = [];

  ngOnInit(): void {
    this.loadMockTemplates();
  }

  private loadMockTemplates(): void {
    this.templates = [
      {
        id: 'RT_1',
        name: 'Standard Receipt',
        headerText: 'ABC Public School\nFee Receipt',
        footerText: 'Thank you for your payment.',
        logoPosition: 'LEFT',
        isDefault: true,
      },
      {
        id: 'RT_2',
        name: 'Minimal Receipt',
        headerText: 'ABC Public School',
        footerText: 'This is a system generated receipt.',
        logoPosition: 'CENTER',
        isDefault: false,
      },
    ];
  }

  setDefault(template: ReceiptTemplate): void {
    this.templates.forEach((t) => (t.isDefault = false));
    template.isDefault = true;
  }
}
