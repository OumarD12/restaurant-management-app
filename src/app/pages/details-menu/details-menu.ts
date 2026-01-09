import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { BottomNav } from '../../components/bottom-nav/bottom-nav';
 
 
@Component({
  selector: 'app-details-menu',
  standalone: true,
  imports: [RouterModule, CommonModule, BottomNav],
  templateUrl: './details-menu.html',
  styleUrls: ['./details-menu.css'],
})
export class DetailsMenu {
  //tout ça on va le recevoir d'une API plus tard des back end
  plat = {
    nom: 'Viande Mixte',
    prixUnitaire: 11000,
    note: 4.5,
    calories: 100,
    temps: 20,
  };

 // Quantité choisie par l'utilisateur
  quantite = 1;

  // Petit message de feedback après clic sur "Ajouter au panier"
  message = '';

  //Calcul du prix
  get prixTotal(): number {
    return this.plat.prixUnitaire * this.quantite;
  }

  //Incrementation
  increment() {
    this.quantite += 1;
    this.message = '';
  }

  // La quantité ici descend pas en bas de 1
  decrement() {
    if (this.quantite > 1) {
      this.quantite -= 1;
      this.message = '';
    }
  }

  //aout panier fake
  ajouterAuPanier() {
    this.message = `Ajouté au panier : ${this.quantite} x ${this.plat.nom} = ${this.prixTotal} F)`;
  }
}
