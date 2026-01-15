import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Favoris } from './pages/favoris/favoris';
import { Panier } from './pages/panier/panier';
import { Profile } from './pages/profile/profile';
import { Connexion } from './pages/auth/connexion/connexion';
import { Inscription } from './pages/auth/inscription/inscription';
import { MotDePasseOublie } from './pages/auth/mot-de-passe-oublie/mot-de-passe-oublie';
import { DetailsMenu } from './pages/details-menu/details-menu';
import { Commande } from './pages/commande/commande';

export const routes: Routes = [
    { path: '', component: Home },
    { path: 'favoris', component: Favoris },
    { path: 'panier', component: Panier },
    { path: 'profile', component: Profile },
    { path: 'auth/connexion', component: Connexion },
    { path: 'auth/inscription', component: Inscription },
    { path: 'auth/mot-de-passe-oublie', component: MotDePasseOublie },
    { path: 'details-menu/:id', component: DetailsMenu },
    { path: 'commande', component: Commande },
    { path: '**', redirectTo: '' }
];
