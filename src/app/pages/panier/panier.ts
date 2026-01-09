import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BottomNav } from '../../components/bottom-nav/bottom-nav';
import { FormsModule } from "@angular/forms";
import { time } from 'console';


@Component({
  selector: 'app-panier',
  imports: [BottomNav, FormsModule, CommonModule],
  templateUrl: './panier.html',
  styleUrl: './panier.css',
})
export class Panier {
  
  cart = [
    { name: 'Burger', price: 12000, qty: 1, time : 20 ,image: 'assets/a.jpeg', category: 'Européens' },
    { name: 'Pizza', price: 5000, qty: 1, time : 12, image: 'assets/b.jpeg', category: 'Européens' },
    { name: 'Poulet', price: 8000, qty: 1, time : 5, image: 'assets/c.jpeg', category: 'Européens' },
    { name: 'Frite', price: 2500, qty: 1, time : 25, image: 'assets/e.jpeg', category: 'Suppléments' },
  ];

  get total() {
    return this.cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  }

  increase(item: any) {
    item.qty++;
  }

  decrease(item: any) {
    if (item.qty > 1) item.qty--;
  }
}
