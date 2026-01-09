# 📚 Guide d'Apprentissage Angular - Composant Connexion

## ✅ Ce qu'on vient de faire

### 1. **FormsModule** - Pour les formulaires
```typescript
import { FormsModule } from '@angular/forms';
```
- Permet d'utiliser `[(ngModel)]` pour lier les inputs aux variables
- C'est comme créer un pont entre le HTML et le TypeScript

### 2. **Variables dans la classe** - Stocker les données
```typescript
identifiant: string = '';  // Variable pour l'identifiant
motDePasse: string = '';   // Variable pour le mot de passe
```
- Ces variables stockent ce que l'utilisateur tape
- `string` = type texte
- `= ''` = valeur par défaut (chaîne vide)

### 3. **[(ngModel)]** - Lier les inputs
```html
<input [(ngModel)]="identifiant" name="identifiant">
```
- **[(ngModel)]** = "two-way binding" (liaison bidirectionnelle)
- Quand l'utilisateur tape → la variable se met à jour
- Si on change la variable → l'input se met à jour aussi

### 4. **Méthodes** - Actions quand on clique
```typescript
seConnecter() {
  // Code qui s'exécute quand on clique sur "Se connecter"
}
```
- Une méthode = une fonction dans la classe
- Elle peut être appelée depuis le HTML avec `(click)` ou `(ngSubmit)`

### 5. **Router** - Changer de page
```typescript
this.router.navigate(['/']);  // Va à la page d'accueil
```
- `Router` = service Angular pour naviguer
- `navigate(['/route'])` = change de page

### 6. **localStorage** - Sauvegarder temporairement
```typescript
localStorage.setItem('estConnecte', 'true');
```
- Stocke des données dans le navigateur
- Persiste même après fermeture de la page
- **Note** : Ce n'est pas sécurisé pour la production, mais OK pour apprendre

### 7. **Directives Angular dans le HTML**

| Directive | Signification | Exemple |
|-----------|---------------|---------|
| `[(ngModel)]` | Lie un input à une variable | `[(ngModel)]="identifiant"` |
| `(click)` | Appelle une méthode au clic | `(click)="seConnecter()"` |
| `(ngSubmit)` | Appelle une méthode à la soumission du formulaire | `(ngSubmit)="seConnecter()"` |
| `*ngIf` | Affiche seulement si condition vraie | `*ngIf="messageErreur"` |
| `{{ }}` | Affiche une variable | `{{ messageErreur }}` |
| `[disabled]` | Désactive un élément | `[disabled]="isLoading"` |

## 🧪 Comment tester

1. Lancez l'application : `ng serve`
2. Allez sur `/auth/connexion`
3. Testez avec :
   - **Identifiant** : `admin`
   - **Mot de passe** : `admin123`
4. Vous devriez être redirigé vers la page d'accueil

## 📝 Prochaines étapes

On va continuer avec le composant **Inscription** qui fonctionne de manière similaire !
