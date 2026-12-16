import { Component, OnInit, inject, signal } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { Product } from '../../models/product';
import { ProductService } from '../../services/product';

@Component({
  selector: 'app-products',
  imports: [FormsModule],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class ProductsComponent implements OnInit {
  private productService = inject(ProductService);

  products = signal<Product[]>([]);
  errorMessage = signal('');
  loading = signal(false);

  newProduct: Product = { name: '', price: 0 };

  // Modification
  editingId = signal<number | null>(null);
  editProduct: Product = { name: '', price: 0 };

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.loading.set(true);
    this.productService.getAll().subscribe({
      next: data => {
        this.products.set(data);
        this.loading.set(false);
      },
      error: err => {
        this.loading.set(false);
        this.showError('Impossible de charger les produits', err);
      },
    });
  }

  addProduct(): void {
    if (!this.isValid(this.newProduct)) {
      this.errorMessage.set('Saisissez un nom et un prix positif.');
      return;
    }
    this.productService.add({ name: this.newProduct.name.trim(), price: this.newProduct.price }).subscribe({
      next: () => {
        this.newProduct = { name: '', price: 0 };
        this.errorMessage.set('');
        this.loadProducts();
      },
      error: err => this.showError('Erreur lors de l’ajout', err),
    });
  }

  startEdit(product: Product): void {
    this.editingId.set(product.id ?? null);
    this.editProduct = { name: product.name, price: product.price };
    this.errorMessage.set('');
  }

  cancelEdit(): void {
    this.editingId.set(null);
  }

  saveEdit(): void {
    const id = this.editingId();
    if (id == null) return;
    if (!this.isValid(this.editProduct)) {
      this.errorMessage.set('Saisissez un nom et un prix positif.');
      return;
    }
    this.productService.update(id, { name: this.editProduct.name.trim(), price: this.editProduct.price }).subscribe({
      next: () => {
        this.editingId.set(null);
        this.errorMessage.set('');
        this.loadProducts();
      },
      error: err => this.showError('Erreur lors de la modification', err),
    });
  }

  deleteProduct(id?: number): void {
    if (id == null) return;
    if (!confirm('Supprimer ce produit ?')) return;
    this.productService.delete(id).subscribe({
      next: () => {
        this.errorMessage.set('');
        this.loadProducts();
      },
      error: err => this.showError('Erreur lors de la suppression', err),
    });
  }

  private isValid(p: Product): boolean {
    return !!p.name && p.name.trim().length > 0 && p.price > 0;
  }

  private showError(context: string, err: HttpErrorResponse): void {
    let detail: string;
    switch (err.status) {
      case 0:
        detail = 'serveur injoignable (backend démarré ? CORS ?)';
        break;
      case 400:
        detail = 'données invalides';
        break;
      case 404:
        detail = 'ressource introuvable';
        break;
      case 500:
        detail = 'erreur interne du serveur';
        break;
      default:
        detail = `code HTTP ${err.status}`;
    }
    this.errorMessage.set(`${context} : ${detail}.`);
  }
}
