import { Component } from '@angular/core';
import { BankTransaction } from '../../models/reconciliation.model';

@Component({
  selector: 'app-bank-import-page',
  templateUrl: './bank-import.page.html',
  styleUrls: ['./bank-import.page.scss'],
})
export class BankImportPage {
  transactions: BankTransaction[] = [];
  fileName = '';
  bankName = 'Unknown Bank';

  isParsing = false;

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (!input.files || input.files.length === 0) return;

    const file = input.files[0];
    this.fileName = file.name;
    this.bankName = this.detectBankName(file.name);
    this.isParsing = true;

    const reader = new FileReader();
    reader.onload = () => {
      const text = reader.result as string;
      this.parseCsv(text);
      this.isParsing = false;
    };
    reader.readAsText(file);
  }

  private parseCsv(csvText: string): void {
    const lines = csvText
      .split('\n')
      .map((l) => l.trim())
      .filter((l) => l.length > 0);

    if (lines.length <= 1) {
      this.transactions = [];
      return;
    }

    const rows = lines.slice(1); // skip header

    this.transactions = rows.map((row, idx) => {
      const cols = row.split(',');

      return {
        id: `BT-${idx + 1}`,
        sessionId: 'TEMP-SESSION',
        transactionDate: cols[0]?.trim(),
        narration: cols[1]?.trim(),
        amount: Number(cols[2]),
        referenceNo: cols[3]?.trim() || undefined,
        bankName: cols[4]?.trim() || this.bankName,
        matched: false,
        importedAt: new Date().toISOString(),
      };
    });
  }

  clear(): void {
    this.transactions = [];
    this.fileName = '';
    this.bankName = 'Unknown Bank';
  }

  private detectBankName(fileName: string): string {
    const name = fileName.toLowerCase();
    if (name.includes('hdfc')) return 'HDFC Bank';
    if (name.includes('icici')) return 'ICICI Bank';
    if (name.includes('sbi')) return 'State Bank of India';
    if (name.includes('axis')) return 'Axis Bank';
    return 'Unknown Bank';
  }
}
