import { Component } from '@angular/core';

interface Order {
  id: number;
  date: string;
  total: number;
  status: string;
}

@Component({
  selector: 'app-order-history',
  templateUrl: './order-history.component.html',
  styleUrls: ['./order-history.component.css'],
  standalone: true
})
export class OrderHistoryComponent {
  orders: Order[] = [
    { id: 101, date: '2025-10-15', total: 85000, status: 'Delivered' },
    { id: 102, date: '2025-10-18', total: 35000, status: 'Pending' }
  ];
}
