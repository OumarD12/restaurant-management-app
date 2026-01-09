import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-commande',
  standalone: true,
  imports: [RouterModule, CommonModule],
  templateUrl: './commande.html',
  styleUrls: ['./commande.css'],
})
export class Commande {
  total = 17500;
  livraison = 1150;
  totalFinal = this.total + this.livraison;

  goToAdresse() {
    const adresse = document.getElementById('adresse');
    if (adresse) {
      adresse.scrollIntoView({ behavior: 'smooth' });
    }
  }


  confirmCommande() {
    alert('Commande confirmée !');
  }
}
