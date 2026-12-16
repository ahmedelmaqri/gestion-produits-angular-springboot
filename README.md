# Gestion des produits — Angular + Spring Boot

TP : interface Angular de gestion de produits connectée à une API REST Spring Boot.

| Dossier | Contenu | Port |
|---|---|---|
| [`gestion-produits/`](gestion-produits) | Frontend Angular 21 (liste, ajout, modification, suppression, erreurs HTTP) | 4200 |
| [`gestion-produits-api/`](gestion-produits-api) | API REST Spring Boot 3.5 + JPA + H2 (5 produits de test) | 8080 |

## Lancement

```bash
# Terminal 1 — backend
cd gestion-produits-api
mvn spring-boot:run

# Terminal 2 — frontend
cd gestion-produits
npm install --legacy-peer-deps
ng serve --open
```

Détails (structure, endpoints, état du TP) : [gestion-produits/README.md](gestion-produits/README.md).
