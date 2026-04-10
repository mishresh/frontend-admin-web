import { Component, EventEmitter, Input, Output, ViewChild, ElementRef } from '@angular/core';
import { ClassFeeStatus } from '../../models/class-fee-status.model';

@Component({
  selector: 'vl-receipt-preview',
  templateUrl: './receipt-preview.component.html',
  styleUrls: ['./receipt-preview.component.scss'],
})
export class ReceiptPreviewComponent {
  /** Transaction context */
  @Input() student!: ClassFeeStatus;
  @Input() amountPaid!: number;
  @Input() paymentMode!: 'CASH' | 'UPI' | 'BANK';

  /** System-controlled fields (IMPORTANT) */
  @Input() receiptNo!: string;
  @Input() printedAt: Date = new Date();

  /** Parent coordination */
  @Output() closeRequested = new EventEmitter<void>();

  /** Audit */
  @Output() reprintRequested = new EventEmitter<{ reason: string }>();

  @ViewChild('printArea') printArea!: ElementRef<HTMLDivElement>;

  /** Reprint UI state */
  isReprint = false;
  reprintReason = '';

  close(): void {
    this.closeRequested.emit();
  }

  print(): void {
    this.openPrintWindow();
  }

  downloadPdf(): void {
    this.openPrintWindow(true);
  }

  confirmReprint(): void {
    if (!this.reprintReason.trim()) {
      alert('Reprint reason is mandatory');
      return;
    }

    /** Emit audit event upward */
    this.reprintRequested.emit({ reason: this.reprintReason });

    this.isReprint = false;
    this.reprintReason = '';
    this.openPrintWindow();
  }

  private openPrintWindow(asPdf = false): void {
    const html = this.printArea.nativeElement.innerHTML;

    const win = window.open('', '_blank', 'width=420,height=650');
    if (!win) return;

    win.document.open();
    win.document.write(`
      <html>
        <head>
          <title>Fee Receipt</title>
          <style>
            body {
              margin: 0;
              padding: 0;
              font-family: "Courier New", monospace;
              color: #000;
            }
          </style>
        </head>
        <body>
          ${html}
        </body>
      </html>
    `);
    win.document.close();

    setTimeout(() => {
      win.print();
      if (!asPdf) win.close();
    }, 300);
  }
}
