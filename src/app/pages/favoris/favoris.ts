import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { BottomNav } from '../../components/bottom-nav/bottom-nav';
import { FavoritesService } from '../../services/favorites.service';
import { Plat, Supplement } from '../../services/menu-data.service';

@Component({
  selector: 'app-favoris',
  imports: [RouterModule, CommonModule, BottomNav],
  templateUrl: './favoris.html',
  styleUrl: './favoris.css',
})
export class Favoris {
  favorites: (Plat | Supplement)[] = [];

  constructor(private favoritesService: FavoritesService) {
    this.favorites = this.favoritesService.getFavorites();
  }

  // Récupérer le prix (compatible avec Plat et Supplement)
  getPrice(item: Plat | Supplement): number {
    return 'Prix' in item ? item.Prix : item.prix;
  }

  // Retirer des favoris
  removeFavorite(item: Plat | Supplement) {
    this.favoritesService.toggleFavorite(item);
    this.favorites = this.favoritesService.getFavorites();
  }
}
