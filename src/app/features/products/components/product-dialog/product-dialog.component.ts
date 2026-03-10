import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { Product } from '../../models/product';

export type ProductDialogMode = 'create' | 'edit';

export interface ProductDialogData {
  mode: ProductDialogMode;
  product?: Product;
}

export interface ProductDialogResult {
  mode: ProductDialogMode;
  value: Omit<Product, '_id'>;
  id?: string;
}

@Component({
  selector: 'app-product-dialog',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule
  ],
  templateUrl: './product-dialog.component.html',
  styleUrl: './product-dialog.component.css'
})
export class ProductDialogComponent {
  private readonly fb = inject(FormBuilder);
  private readonly dialogRef = inject(MatDialogRef<ProductDialogComponent>);
  readonly data = inject<ProductDialogData>(MAT_DIALOG_DATA);

  readonly form = this.fb.group({
    name: [this.data.product?.name ?? '', [Validators.required]],
    price: [
      this.data.product?.price ?? null,
      [Validators.required, Validators.min(0)]
    ],
    description: [this.data.product?.description ?? '', [Validators.required]]
  });

  get title(): string {
    return this.data.mode === 'create' ? 'Add Product' : 'Edit Product';
  }

  cancel(): void {
    this.dialogRef.close();
  }

  save(): void {
    this.form.markAllAsTouched();
    if (this.form.invalid) return;

    const value = this.form.getRawValue();
    const result: ProductDialogResult = {
      mode: this.data.mode,
      id: this.data.product?._id,
      value: {
        name: value.name ?? '',
        price: Number(value.price),
        description: value.description ?? ''
      },
    };
    console.log(value);
    
    this.dialogRef.close(result);
  }
}

