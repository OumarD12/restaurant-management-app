import { Component } from '@angular/core';
import { RouterModule, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-connexion',
  standalone: true,
  imports: [RouterModule, CommonModule, FormsModule], // FormsModule ajouté pour les formulaires
  templateUrl: './connexion.html',
  styleUrls: ['./connexion.css'],
})
export class Connexion {
  identifiant: string = '';
  motDePasse: string = '';

  // Variable pour afficher un message d'erreur si la connexion échoue
  messageErreur: string = '';

  // Variable pour indiquer si on est en train de se connecter (pour désactiver le bouton)
  isLoading: boolean = false;

  // Le Router permet de changer de page après la connexion
  constructor(private router: Router) {
    // Le constructeur est appelé quand le composant est créé
    // On peut y mettre du code d'initialisation si besoin
  }

  seConnecter() {
    this.messageErreur = '';

    if (!this.identifiant || !this.motDePasse) {
      this.messageErreur = 'Veuillez remplir tous les champs';
      return; // Arrêter l'exécution si les champs sont vides
    }

    this.isLoading = true;

   //ça la c'est simulation d'authentification pour l'instant, ce qu'on va donner au back end
    setTimeout(() => {
      if (this.identifiant === 'admin' && this.motDePasse === 'admin123') {
        // Connexion réussie !
        console.log('Connexion réussie !');

        // Sauvegarder dans le localStorage (temporairement, pour simuler une session) VU EN JAVASCRIPT YOSHAA
        localStorage.setItem('estConnecte', 'true');
        localStorage.setItem('utilisateur', this.identifiant);

        // Rediriger vers la page d'accueil
        this.router.navigate(['/']);
      } else {
        // Connexion échouée
        this.messageErreur = 'Identifiant ou mot de passe incorrect';
        this.isLoading = false;
      }
    }, 1000); // on va faire une simulation d'appel API pour l'instant
  }

  
  connexionGoogle() {
    console.log("Connexion avec Google (non implémentée pour l'instant)");
   // Pour google je ne sais pas comment on va faire pour l'instant
  }
}
