import { Component } from '@angular/core';

interface Product {
  id: number;
  name: string;
  price: number;
  stock: number;
}

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.css'],
  standalone: true
})
export class ProductListComponent {
  products: Product[] = [
    { id: 1, name: 'Laptop', price: 85000, stock: 10 },
    { id: 2, name: 'Smartphone', price: 35000, stock: 20 }
  ];
}
