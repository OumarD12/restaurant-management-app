import { Component, OnInit } from '@angular/core';
import { RouterModule, ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { BottomNav } from '../../components/bottom-nav/bottom-nav';
import { MenuDataService, Plat, Supplement } from '../../services/menu-data.service';
 
 
@Component({
  selector: 'app-details-menu',
  standalone: true,
  imports: [RouterModule, CommonModule, BottomNav],
  templateUrl: './details-menu.html',
  styleUrls: ['./details-menu.css'],
})
export class DetailsMenu implements OnInit {
  plat: Plat | Supplement | null = null;

 // Quantité choisie par l'utilisateur
  quantite = 1;

  // Petit message de feedback après clic sur "Ajouter au panier"
  message = '';

  constructor(
    private route: ActivatedRoute,
    private menuDataService: MenuDataService
  ) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      const platId = parseInt(id, 10);
      this.plat = this.menuDataService.getPlatById(platId) || 
                  this.menuDataService.getSupplementById(platId) || 
                  null;
      
      // Si pas trouvé, utiliser les valeurs par défaut (comme Plat)
      if (!this.plat) {
        this.plat = {
          id: platId,
          nom: 'Viande Mixte',
          Prix: 11000,
          image: '',
          note: 4.5,
          calories: 100,
          temps: 20,
        } as Plat;
      }
    }
  }

  // Récupérer le prix unitaire (compatible avec Plat et Supplement)
  get prixUnitaire(): number {
    if (!this.plat) return 0;
    return 'Prix' in this.plat ? this.plat.Prix : this.plat.prix;
  }

  // Récupérer les calories (seulement pour Plat)
  get calories(): number {
    if (!this.plat || !('calories' in this.plat)) return 0;
    return (this.plat as Plat).calories || 0;
  }

  // Récupérer le temps (seulement pour Plat)
  get temps(): number {
    if (!this.plat || !('temps' in this.plat)) return 0;
    return (this.plat as Plat).temps || 0;
  }

  //Calcul du prix total
  get prixTotal(): number {
    return this.prixUnitaire * this.quantite;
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

  //ajout panier fake
  ajouterAuPanier() {
    if (this.plat) {
      this.message = `Ajouté au panier : ${this.quantite} x ${this.plat.nom} = ${this.prixTotal} F`;
    }
  }
}
