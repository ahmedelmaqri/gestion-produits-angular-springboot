import { Component } from '@angular/core';
import { ProductsComponent } from './pages/products/products';

@Component({
  selector: 'app-root',
  imports: [ProductsComponent],
  template: '<app-products />',
})
export class App {}
