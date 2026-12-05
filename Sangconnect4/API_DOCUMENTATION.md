# Documentation de l'API SangConnect

## Swagger UI
- Interface interactive : http://localhost:3000/api-docs
- Spécification OpenAPI 3.0.3 (JSON) : http://localhost:3000/api-docs.json

## Lancer la documentation en local
```bash
npm install swagger-jsdoc swagger-ui-express
npm run dev
```
Puis ouvrir http://localhost:3000/api-docs. La spécification est générée au démarrage à partir des
annotations `@openapi` de `src/routes/*.js` et de `src/config/swagger.js` (schémas, sécurité).

## Catégories
| Tag | Endpoints | Accès |
|---|---|---|
| Donneurs | `GET/POST /api/donneurs`, `GET/PUT/PATCH/DELETE /api/donneurs/{id}` | Public (aucun middleware d'authentification actuellement) |
| Authentication | `POST /api/auth/register`, `POST /api/auth/login` | Public |
| Authentication | `GET /api/auth/me` | JWT requis |

## Authentification
1. `POST /api/auth/login` avec `{ "email", "password" }` → réponse `{ "token", "user" }`.
2. Dans Swagger UI, cliquer sur **Authorize** et coller le token (Swagger ajoute `Bearer`).
3. Les routes protégées reçoivent `Authorization: Bearer <token>`.

La déclaration OpenAPI ne protège rien : la protection réelle est le middleware `authenticate`.

## Conventions de réponse
- Succès : JSON de la ressource ; `201` à la création ; `204` sans contenu à la suppression.
- Erreur de validation (`400`) : `{ "message": "Données invalides", "errors": [{ "field", "message" }] }`
- Autres erreurs (`401`, `409`, `500`…) : `{ "message": "..." }`
