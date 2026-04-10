import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

/**
 * SharedModule
 * ------------
 * Central place for shared Angular modules, components,
 * directives, and pipes used across the ERP.
 *
 * NOTE:
 * - Keep this module dependency-free.
 * - Do NOT put feature-specific logic here.
 * - Safe to import in any Admin/Teacher module.
 */
@NgModule({
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  exports: [CommonModule, FormsModule, ReactiveFormsModule],
  declarations: [
    // shared components (future)
    // shared pipes (future)
    // shared directives (future)
  ],
})
export class SharedModule {}
