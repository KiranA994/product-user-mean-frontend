import { Component, DestroyRef, inject, OnInit } from '@angular/core';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { Product } from '../../models/product';
import { ProductsService } from '../../services/products.service';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FaIconLibrary, FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faPencil, faTrash } from '@fortawesome/free-solid-svg-icons';
import { ProductDialogComponent, ProductDialogResult } from '../product-dialog/product-dialog.component';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [MatTableModule, FontAwesomeModule, MatDialogModule, MatButtonModule],
  templateUrl: './products.component.html',
  styleUrl: './products.component.css'
})
export class ProductsComponent implements OnInit{
  dataSource = new MatTableDataSource<Product>();
  displayedColumns: string[] = ['name', 'price', 'description', 'action'];
  private productService = inject(ProductsService);
  private destroyRef = inject(DestroyRef);
  private library = inject(FaIconLibrary);
  private dialog = inject(MatDialog);

  constructor(private toastr: ToastrService) {}
  
  ngOnInit(): void {
    this.library.addIcons(
      faPencil,
      faTrash
    );
    this.getAllProducts();
  }

  onAdd(): void {
    const dialogRef = this.dialog.open(ProductDialogComponent, {
      width: '520px',
      data: { mode: 'create' as const }
    });

    dialogRef.afterClosed()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((result?: ProductDialogResult) => {
        if (!result) return;

        this.productService.createProduct(result.value)
          .pipe(takeUntilDestroyed(this.destroyRef))
          .subscribe({
            next: () => {
              this.getAllProducts();
              this.toastr.success("Product added successfully","Success");
            },
            error: (err) => this.toastr.error(err.error.message,"Failed")
          });
      });
  }

  onEdit(product: Product): void {
    const dialogRef = this.dialog.open(ProductDialogComponent, {
      width: '520px',
      data: { mode: 'edit' as const, product }
    });
    console.log(product);
    
    dialogRef.afterClosed()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((result?: ProductDialogResult) => {
        if (!result || !result.id) return;

        this.productService.updateProduct(result.id, { ...result.value, _id: result.id })
          .pipe(takeUntilDestroyed(this.destroyRef))
          .subscribe({
            next: () => {
              this.getAllProducts();
              this.toastr.success("Product updated successfully","Success");
            },
            error: (err) => this.toastr.error(err.error.message,"Failed")
          });
      });
  }

  onDelete(product: Product): void {
    if (!product._id) return;
    const ok = confirm(`Delete "${product.name}"?`);
    if (!ok) return;

    this.productService.deleteProduct(product._id)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: () => {
          this.getAllProducts();
          this.toastr.success("Product deleted successfully","Success");
        },
        error: (err) => this.toastr.error(err.error.message,"Failed")
      });
  }

  getAllProducts() {
    this.productService.getAllProducts()
    .pipe(takeUntilDestroyed(this.destroyRef))
    .subscribe({
      next: (res: Product[]) => {
       
        if(res){
          this.dataSource.data = res;
        }
        
      },
      error: (err) => {
        this.toastr.error(err.error.message,"Failed");
      }
    })
  }
}

