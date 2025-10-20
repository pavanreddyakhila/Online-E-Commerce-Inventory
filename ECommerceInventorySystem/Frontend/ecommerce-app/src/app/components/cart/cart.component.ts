import { Component } from '@angular/core';

interface CartItem {
  id: number;
  name: string;
  quantity: number;
  price: number;
}

@Component({
  selector: 'app-cart',
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.css'],
  standalone: true
})
export class CartComponent {
  cartItems: CartItem[] = [
    { id: 1, name: 'Laptop', quantity: 1, price: 85000 },
    { id: 2, name: 'Smartphone', quantity: 2, price: 70000 }
  ];

  get total() {
    return this.cartItems.reduce((sum, item) => sum + item.price, 0);
  }
}
