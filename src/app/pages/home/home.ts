import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { BottomNav } from '../../components/bottom-nav/bottom-nav';
import { MenuDataService, Plat, Supplement } from '../../services/menu-data.service';
import { FavoritesService } from '../../services/favorites.service';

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
  plats: Plat[] = [];
  supplements: Supplement[] = [];

  constructor(
    private menuDataService: MenuDataService,
    private favoritesService: FavoritesService
  ) {
    this.plats = this.menuDataService.plats;
    this.supplements = this.menuDataService.supplements;
  }

  // Vérifier si un plat est en favoris
  isFavorite(itemId: number): boolean {
    return this.favoritesService.isFavorite(itemId);
  }

  // Toggle favoris
  toggleFavorite(item: Plat | Supplement, event: Event) {
    event.stopPropagation();
    this.favoritesService.toggleFavorite(item);
  }
}
