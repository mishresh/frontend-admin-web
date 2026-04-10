import { Component, OnInit } from '@angular/core';

interface PaymentModeConfig {
  id: string;
  name: string; // Cash, UPI, Bank, Cheque, Online
  requiresReference: boolean;
  active: boolean;
}

@Component({
  selector: 'app-payment-modes-page',
  templateUrl: './payment-modes.page.html',
  styleUrls: ['./payment-modes.page.scss'],
})
export class PaymentModesPage implements OnInit {
  modes: PaymentModeConfig[] = [];

  ngOnInit(): void {
    this.loadDefaults();
  }

  private loadDefaults(): void {
    this.modes = [
      { id: 'PM_CASH', name: 'Cash', requiresReference: false, active: true },
      { id: 'PM_UPI', name: 'UPI', requiresReference: true, active: true },
      { id: 'PM_BANK', name: 'Bank Transfer', requiresReference: true, active: true },
      { id: 'PM_CHEQUE', name: 'Cheque', requiresReference: true, active: false },
      { id: 'PM_ONLINE', name: 'Online Gateway', requiresReference: true, active: true },
    ];
  }

  toggleActive(mode: PaymentModeConfig): void {
    mode.active = !mode.active;
  }

  toggleReference(mode: PaymentModeConfig): void {
    mode.requiresReference = !mode.requiresReference;
  }
}
