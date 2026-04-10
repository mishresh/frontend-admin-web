import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { PayScaleService } from '../../services/pay-scale.service';
import { PayScale } from '../../models/pay-scale.model';

@Component({
  templateUrl: './pay-scale-editor.page.html',
})
export class PayScaleEditorPage implements OnInit {
  model!: PayScale;

  constructor(
    private route: ActivatedRoute,
    private service: PayScaleService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id')!;

    if (id === 'new') {
      this.model = {
        id: '',
        name: '',
        effectiveFrom: '',
        components: {
          basicPct: 60,
          hraPct: 20,
          allowancesPct: 20,
        },
        defaultGross: 0,
      };
    } else {
      this.service.getById(id).subscribe((s) => {
        this.model = { ...s! };
      });
    }
  }

  save(): void {
    this.service.save(this.model).subscribe(() => {
      this.router.navigate(['/finance/payroll/pay-scale']);
    });
  }
}
