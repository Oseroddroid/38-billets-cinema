# Billets de cinéma — Projet 38

Application complète écrite en français, inspirée du dépôt [isurumb/online-movie-ticket-booking-system](https://github.com/isurumb/online-movie-ticket-booking-system) mais avec un code original.

## Démarrage

```powershell
cd "C:\Users\hp Zbook 15 G5\Documents\99projet\38-billets-cinema"
node server.js
```

Ouvre `http://localhost:6038`. Les données sont créées automatiquement dans `data/items.json` avec 5 exemples.

## Structure

```text
38-billets-cinema/
├── README.md
├── start.ps1 / status.ps1
├── server.js
├── src/
│   ├── app.js
│   ├── config/db.js
│   ├── models/Item.js
│   ├── controllers/itemController.js
│   ├── routes/itemRoutes.js
│   ├── middleware/errorMiddleware.js
│   └── utils/seed.js
├── public/ (index.html, style.css, app.js)
└── docs/ (GUIDE, FICHES, RECONSTRUCTION, EXAMEN, CORRIGE, ORAL)
```

## API

| Méthode | URL | Action |
|---|---|---|
| GET | `/api/billets-cinema` | Lister (et `?q=` pour chercher) |
| POST | `/api/billets-cinema` | Créer |
| PUT | `/api/billets-cinema/:id` | Modifier |
| DELETE | `/api/billets-cinema/:id` | Supprimer |
| GET | `/api/sante` | Vérification |

## Documentation

Commence par `docs/FICHES.md`, puis `docs/GUIDE.md`. Passe `docs/EXAMEN.md` (noté /40) avant d'ouvrir `docs/CORRIGE.md`.
