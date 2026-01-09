import { Component } from '@angular/core';
import { RouterModule, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-mot-de-passe-oublie',
  standalone: true,
  imports: [RouterModule, CommonModule, FormsModule],
  templateUrl: './mot-de-passe-oublie.html',
  styleUrls: ['./mot-de-passe-oublie.css'],
})
export class MotDePasseOublie {
  email = '';
  messageErreur = '';
  messageSucces = '';
  isLoading = false;

  constructor(private router: Router) {}

  envoyerLien() {
    this.messageErreur = '';
    this.messageSucces = '';

    // Validation de champs (Conseil Mr SIDI !!!)
    if (!this.email) {
      this.messageErreur = 'Veuillez entrer votre email';
      return;
    }

    // Petit check basique pour l'email (Conseil Mr SIDI !!!)
    if (!this.email.includes('@')) {
      this.messageErreur = 'Email invalide';
      return;
    }

    this.isLoading = true;

    // Simulation d'appel backend (pour l'instant)
    setTimeout(() => {
      this.messageSucces = 'Un lien de réinitialisation a été envoyé à ' + this.email;
      this.isLoading = false;

      // Après 1s, retour à la connexion (Redirection vers la page de connexion)
      setTimeout(() => this.router.navigate(['/auth/connexion']), 1000);
    }, 1000);
  }
}
