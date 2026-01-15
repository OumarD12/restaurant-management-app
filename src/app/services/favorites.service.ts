import { Injectable } from '@angular/core';
import { Plat, Supplement } from './menu-data.service';

@Injectable({
  providedIn: 'root'
})
export class FavoritesService {
  private favorites: (Plat | Supplement)[] = [];

  // Ajouter ou retirer des favoris
  toggleFavorite(item: Plat | Supplement): boolean {
    const index = this.favorites.findIndex(f => f.id === item.id);
    if (index > -1) {
      this.favorites.splice(index, 1);
      return false; // Retiré
    } else {
      this.favorites.push(item);
      return true; // Ajouté
    }
  }

  // Vérifier si un item est en favoris
  isFavorite(itemId: number): boolean {
    return this.favorites.some(f => f.id === itemId);
  }

  // Récupérer tous les favoris
  getFavorites(): (Plat | Supplement)[] {
    return this.favorites;
  }
}
