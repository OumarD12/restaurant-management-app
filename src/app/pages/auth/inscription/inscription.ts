import { Component } from '@angular/core';
import { RouterModule, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-inscription',
  standalone: true,
  imports: [RouterModule, CommonModule, FormsModule],
  templateUrl: './inscription.html',
  styleUrls: ['./inscription.css'],
})
export class Inscription {
  username = 'oumar';
  email = 'oumar@gmail.com';
  telephone = '00000';
  password = '123456';
  confirmPassword = '123456';

  // États d'affichage
  messageErreur = '';
  messageSucces = '';
  isLoading = false;

  constructor(private router: Router) {}
  
  inscrire() {
    this.messageErreur = '';
    this.messageSucces = '';

    // Petites validations de champs (Conseil Mr SIDI !!!)
    if (!this.username || !this.email || !this.telephone || !this.password || !this.confirmPassword) {
      this.messageErreur = 'Veuillez remplir tous les champs';
      return;
    }

    if (this.password !== this.confirmPassword) {
      this.messageErreur = 'Les mots de passe ne correspondent pas';
      return;
    }

    this.isLoading = true;

    // Simulation d'appel backend (pour l'instant)
    setTimeout(() => {
      // On simule un succès : on stocke une info en localStorage VU EN JAVASCRIPT YOSHAA
      localStorage.setItem('lastRegisteredUser', JSON.stringify({
        username: this.username,
        email: this.email,
        telephone: this.telephone,
      }));

      this.messageSucces = 'Compte créé ! Vous pouvez vous connecter.';
      this.isLoading = false;

      // Redirection vers la page de connexion après 1s
      setTimeout(() => this.router.navigate(['/auth/connexion']), 800);
    }, 1000);
  }
}
