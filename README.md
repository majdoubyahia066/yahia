# MYfilm — Gestion de films (partie Yahia)

Partie « données » de l'application MYfilm : **service API REST, opérations CRUD,
formulaires d'ajout / de modification et leur validation, gestion des erreurs**.

L'interface (accueil, catalogue, favoris…) est développée séparément par Mouadh.
Ce projet se lance et se teste seul ; la documentation d'intégration est dans
[INTEGRATION.md](INTEGRATION.md).

## Technologies

React 19 · Vite · JavaScript (sans TypeScript) · React Router · Context API ·
Fetch API (async/await) · HTML5 · CSS3

## Installation et lancement

### 1. Lancer l'API REST (fournie par l'enseignante)

```bash
git clone https://github.com/sirineelayeb/api-films.git
cd api-films
npm install
npm start          # → http://localhost:3000/movies
```

`npm run reset` (dans `api-films`) remet les films de départ.

### 2. Lancer ce projet

```bash
cd gestion-films-yahia
npm install
npm run dev        # → http://localhost:5174
```

L'adresse de l'API se change sans toucher au code : copier `.env.example` en `.env`
et modifier `VITE_API_URL`.

| Commande          | Rôle                                   |
| ----------------- | -------------------------------------- |
| `npm run dev`     | serveur de développement               |
| `npm run build`   | version de production (dossier `dist`) |
| `npm run preview` | tester la version de production        |
| `npm run lint`    | vérifier le code (imports, hooks…)     |

## API utilisée

Routes lues dans le code du dépôt `api-films` (`server.js`, json-server) :

| Méthode  | Route         | Réponse                                 |
| -------- | ------------- | --------------------------------------- |
| `GET`    | `/movies`     | 200 + liste des films                   |
| `GET`    | `/movies/:id` | 200 + film, **404** s'il n'existe pas   |
| `POST`   | `/movies`     | **201** + film créé (avec son `id`)     |
| `PUT`    | `/movies/:id` | 200 + film modifié                      |
| `DELETE` | `/movies/:id` | 200                                     |

En cas de données invalides, le serveur répond **400** avec `{ "errors": [...] }`.

> ⚠️ Le cahier des charges indiquait `http://localhost:3000/films`, mais l'API
> expose la ressource **`/movies`** (`/films` renvoie 404). Le service utilise donc
> `/movies` ; le nom est défini une seule fois (`RESOURCE` dans `filmService.js`).

## Pages

| Route                 | Page                                                   |
| --------------------- | ------------------------------------------------------ |
| `/films`              | liste de gestion (Modifier / Supprimer sur chaque film) |
| `/films/ajouter`      | formulaire d'ajout → redirige vers `/films`            |
| `/films/modifier/:id` | formulaire prérempli → redirige vers `/films/:id`      |
| `/films/:id`          | fiche simple (pour tester ; la vraie page est celle de Mouadh) |

## Validation des formulaires

Les règles sont dans `src/utils/validation.js` (une fonction par champ).

| Champ       | Règle                                                          |
| ----------- | -------------------------------------------------------------- |
| Titre       | obligatoire                                                    |
| Réalisateur | obligatoire                                                    |
| Genre       | sélection obligatoire dans la liste                            |
| Année       | nombre entier entre 1888 et l'année actuelle                   |
| Durée       | nombre entier de minutes, strictement positif                  |
| Note        | nombre entre 0 et 10 (la virgule est acceptée : `8,5`)         |
| Affiche     | URL `http(s)://` **et** l'image doit réellement se charger     |

- chaque champ est vérifié quand on le quitte, l'erreur s'affiche sous le champ ;
- l'erreur disparaît dès que la saisie devient correcte ;
- à l'envoi, s'il reste une erreur : rien n'est envoyé et le curseur va sur le
  premier champ incorrect ;
- le bouton est désactivé pendant l'envoi (pas de double ajout).

## Gestion des erreurs

Toutes les erreurs sont des `ApiError` avec un message en français :

| Cas                               | `code`             | `status` |
| --------------------------------- | ------------------ | -------- |
| API arrêtée / injoignable         | `CONNEXION`        | 0        |
| Pas de réponse après 10 secondes  | `DELAI`            | 0        |
| Réponse illisible ou incomplète   | `REPONSE_INVALIDE` | —        |
| Données refusées par le serveur   | `DONNEES_REFUSEES` | 400      |
| Film introuvable                  | `INTROUVABLE`      | 404      |
| Panne du serveur                  | `SERVEUR`          | 500+     |

Chaque opération affiche son propre message : « Impossible de charger les films »
(GET), « Impossible d'ajouter le film » (POST), « Impossible de modifier le film »
(PUT), « La suppression a échoué » (DELETE). Un bouton **Réessayer** est proposé
pour les chargements. La suppression demande toujours une **confirmation**.

## Structure

```text
src/
├── components/   FilmForm, FormField, PosterPreview, ConfirmDialog,
│                 AddFilmButton, EditFilmButton, DeleteFilmButton, …
├── context/      NotificationProvider (messages de succès / d'erreur)
├── hooks/        useFetch, useFilms, useFilm, useNotification
├── pages/        FilmsPage, AddFilmPage, EditFilmPage, FilmDetailsPage, NotFoundPage
├── services/     apiClient.js (fetch), apiErrors.js, filmService.js (5 fonctions)
├── styles/       un fichier CSS par partie (forms, dialog, notifications…)
├── utils/        validation, verifierImage, filmValues, genres, routes, format
├── App.jsx       routes
├── main.jsx      point d'entrée
└── index.css     variables du design system et styles globaux
```
