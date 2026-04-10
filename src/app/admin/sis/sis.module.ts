// src/app/admin/sis/sis.module.ts
import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { SIS_ROUTES } from './sis.routes';

@NgModule({
  imports: [RouterModule.forChild(SIS_ROUTES)],
})
export class SisModule {}
