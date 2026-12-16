# Gestion des produits — Angular + API Spring Boot

Interface Angular de gestion de produits connectée à l'API REST Spring Boot
du dossier voisin `../gestion-produits-api`.

## Architecture

```
Navigateur ──> Angular (http://localhost:4200)
                  │  HTTP / JSON (GET, POST, PUT, DELETE)
                  v
               API Spring Boot (http://localhost:8080/api/products)
                  │
                  v
               Base H2 en mémoire
```

## Lancement

1. Backend, dans un premier terminal :

   ```bash
   cd ../gestion-produits-api
   mvn spring-boot:run
   ```

   Vérification : http://localhost:8080/api/products renvoie 5 produits.

2. Frontend, dans un second terminal :

   ```bash
   npm install --legacy-peer-deps   # première fois seulement
   ng serve --open
   ```

   Si le port 4200 est déjà pris : `ng serve --port 4201 --open`
   (l'origine 4201 est aussi autorisée par le CORS du backend).

## Structure

| Fichier | Rôle |
|---|---|
| `src/app/models/product.ts` | Interface `Product` (id, name, price) |
| `src/app/services/product.ts` | `ProductService` : getAll, getById, add, update, delete |
| `src/app/pages/products/` | `ProductsComponent` : liste, ajout, modification, suppression |
| `src/app/app.config.ts` | `provideHttpClient()` |
| `src/app/app.ts` | Composant racine qui affiche `<app-products />` |

## Endpoints de l'API

| Méthode | URL | Rôle |
|---|---|---|
| GET | /api/products | Lister les produits |
| GET | /api/products/{id} | Consulter un produit |
| POST | /api/products | Créer un produit |
| PUT | /api/products/{id} | Modifier un produit |
| DELETE | /api/products/{id} | Supprimer un produit |

## Travail demandé — état

1. Projet Angular `gestion-produits` créé ✔
2. Modèle `Product` (id, name, price) ✔
3. `ProductService` avec GET, POST, PUT, DELETE ✔
4. Liste des produits ✔
5. Formulaire de création ✔
6. Modification (bouton Modifier → Enregistrer / Annuler) ✔
7. Bouton de suppression (avec confirmation) ✔
8. Erreurs HTTP affichées (serveur injoignable, 400, 404, 500) ✔
9. Testé avec 5 produits chargés au démarrage de l'API ✔

## Tests unitaires

```bash
ng test --watch=false
```

## Remarques

- Angular 21 fonctionne sans zone.js : l'état du composant utilise des signaux,
  et le template la syntaxe `@if` / `@for`.
- `--legacy-peer-deps` contourne un bug de npm 10 avec les dépendances de vitest.
