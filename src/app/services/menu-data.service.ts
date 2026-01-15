import { Injectable } from '@angular/core';

export interface Plat {
  id: number;
  nom: string;
  Prix: number;
  image: string;
  note?: number;
  calories?: number;
  temps?: number;
  description?: string;
  category?: string;
}

export interface Supplement {
  id: number;
  nom: string;
  prix: number;
  image: string;
  category?: string;
}

@Injectable({
  providedIn: 'root'
})
export class MenuDataService {
  // Données centralisées des plats
  plats: Plat[] = [
    { 
      id: 1, 
      nom: 'Burger', 
      Prix: 12000, 
      image: 'assets/burger.jpeg',
      note: 4.5,
      calories: 450,
      temps: 20,
      description: 'Burger délicieux avec viande fraîche, légumes et sauce spéciale',
      category: 'Européens'
    },
    { 
      id: 2, 
      nom: 'Pizza', 
      Prix: 5000, 
      image: 'assets/o.jpeg',
      note: 4.2,
      calories: 350,
      temps: 15,
      description: 'Pizza fraîchement préparée avec des ingrédients de qualité',
      category: 'Européens'
    },
    { 
      id: 3, 
      nom: 'Poulet', 
      Prix: 8000, 
      image: 'assets/b.jpeg',
      note: 4.7,
      calories: 300,
      temps: 25,
      description: 'Poulet grillé aux épices avec accompagnements',
      category: 'Européens'
    },
    { 
      id: 4, 
      nom: 'chawarma', 
      Prix: 15000, 
      image: 'assets/f.jpeg',
      note: 4.8,
      calories: 400,
      temps: 18,
      description: 'Chawarma traditionnel avec viande tendre et légumes frais',
      category: 'Européens'
    },
  ];

  // Données centralisées des suppléments
  supplements: Supplement[] = [
    { 
      id: 5, 
      nom: 'Frite', 
      prix: 2500, 
      image: 'assets/m.jpeg',
      category: 'Suppléments'
    },
    { 
      id: 6, 
      nom: 'Jus', 
      prix: 1500, 
      image: 'assets/a.jpeg',
      category: 'Suppléments'
    },
    { 
      id: 7, 
      nom: "Jus d'orange", 
      prix: 3000, 
      image: 'assets/d.jpeg',
      category: 'Suppléments'
    },
  ];

  // Récupérer un plat par ID
  getPlatById(id: number): Plat | undefined {
    return this.plats.find(p => p.id === id);
  }

  // Récupérer un supplément par ID
  getSupplementById(id: number): Supplement | undefined {
    return this.supplements.find(s => s.id === id);
  }
}
