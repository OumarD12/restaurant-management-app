import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { BottomNav } from '../../components/bottom-nav/bottom-nav';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterModule, CommonModule, BottomNav],
  templateUrl: './home.html',
  styleUrls: ['./home.css'],
})
export class Home {
  categories = ['Européens', 'Africains', 'Asiatiques', 'Sucreries'];

  nom = 'Mariam';
  plats = [
    { id: 1, nom: 'Burger', Prix: 12000, image: 'assets/burger.jpeg' },
    { id: 2, nom: 'Pizza', Prix: 5000, image: 'assets/o.jpeg' },
    { id: 3, nom: 'Poulet', Prix: 8000, image: 'assets/b.jpeg' },
    { id: 4, nom: 'chawarma', Prix: 15000, image: 'assets/f.jpeg' },
  ];

  supplements = [
    { id: 5, nom: 'Frite', prix: 2500, image: 'assets/m.jpeg' },
    { id: 6, nom: 'Jus', prix: 1500, image: 'assets/a.jpeg' },
    { id: 7, nom: "Jus d'orange", prix: 3000, image: 'assets/d.jpeg' },
  ];
}
