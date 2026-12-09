# Intégration avec l'interface de Mouadh

Ce document explique comment utiliser le service API et les formulaires de Yahia
**sans connaître leur fonctionnement interne**.

## 1. Contrat de données

Chaque film a exactement cette forme (ne pas renommer les propriétés) :

```javascript
{
  id: 1,                       // attribué par l'API
  titre: "Inception",
  realisateur: "Christopher Nolan",
  genre: "Science-fiction",
  annee: 2010,                 // nombre
  duree: 148,                  // nombre, en minutes
  note: 8.8,                   // nombre, sur 10
  affiche: "https://example.com/inception.jpg"
}
```

Les fonctions du service **vérifient chaque réponse** et renvoient toujours des
films complets, avec des nombres bien typés.

## 2. Le service : `src/services/filmService.js`

```javascript
import {
  getFilms,
  getFilmById,
  createFilm,
  updateFilm,
  deleteFilm,
} from './services/filmService.js';
```

| Fonction               | Requête              | Renvoie (Promise)                  |
| ---------------------- | -------------------- | ---------------------------------- |
| `getFilms()`           | `GET /movies`        | `Film[]`                           |
| `getFilmById(id)`      | `GET /movies/:id`    | `Film` (erreur 404 si absent)      |
| `createFilm(film)`     | `POST /movies`       | `Film` créé, avec son `id`         |
| `updateFilm(id, film)` | `PUT /movies/:id`    | `Film` modifié                     |
| `deleteFilm(id)`       | `DELETE /movies/:id` | rien                               |

- `film` (création / modification) : un objet du contrat **sans `id`**. Les nombres
  peuvent être des nombres ou des textes (`"2010"`) : ils sont convertis.
- Toutes les fonctions sont asynchrones : utiliser `await` dans un `try/catch`.

```javascript
try {
  const films = await getFilms();
  setFilms(films);
} catch (error) {
  setMessage(error.message); // message en français, prêt à afficher
}
```

### Erreurs

En cas d'échec, les fonctions lancent une `ApiError` :

| Propriété | Contenu                                                            |
| --------- | ------------------------------------------------------------------ |
| `message` | texte en français, affichable tel quel                             |
| `status`  | code HTTP (`404`, `400`, `500`…) ou `0` si le serveur n'a pas répondu |
| `code`    | `CONNEXION`, `DELAI`, `REPONSE_INVALIDE`, `DONNEES_REFUSEES`, `INTROUVABLE`, `SERVEUR`, `HTTP` |
| `details` | liste de précisions (erreurs de validation renvoyées par le serveur) |

Exemple : `if (error.status === 404) afficher « Film introuvable »`.

## 3. Composants prêts à brancher

### Boutons Ajouter / Modifier / Supprimer

```jsx
import AddFilmButton from './components/AddFilmButton.jsx';
import EditFilmButton from './components/EditFilmButton.jsx';
import DeleteFilmButton from './components/DeleteFilmButton.jsx';

<AddFilmButton />                       {/* lien vers /films/ajouter */}
<EditFilmButton id={film.id} />         {/* lien vers /films/modifier/:id */}
<DeleteFilmButton
  film={film}                           // il faut au moins { id, titre }
  onDeleted={(id) => navigate('/films')} // appelé après la suppression
/>
```

- `DeleteFilmButton` affiche une **confirmation**, appelle `deleteFilm`, affiche
  « « Titre » a été supprimé. » puis appelle `onDeleted(id)`. En cas d'échec, la boîte reste
  ouverte avec le message d'erreur.
- Chaque bouton accepte `className` pour reprendre le style de l'interface.

### Pages des formulaires

Ajouter ces routes dans `App.jsx` :

```jsx
<Route path="/films/ajouter" element={<AddFilmPage />} />
<Route path="/films/modifier/:id" element={<EditFilmPage />} />
```

Pour construire les liens, utiliser `modificationUrl(id)` et `filmUrl(id)` de
`src/utils/routes.js` plutôt que d'écrire les chemins à la main.

### Notifications (obligatoire)

Les pages et `DeleteFilmButton` affichent leurs messages de succès avec
`useNotification()`. Il faut donc envelopper l'application dans le fournisseur :

```jsx
// main.jsx
<BrowserRouter>
  <NotificationProvider>
    <App />
  </NotificationProvider>
</BrowserRouter>
```

## 4. Fichiers à reprendre

| Dossier / fichier                       | Rôle                                   |
| --------------------------------------- | -------------------------------------- |
| `src/services/`                         | service API (3 fichiers)               |
| `src/context/`, `src/hooks/useNotification.js` | notifications                   |
| `src/hooks/useFetch.js`, `useFilm.js`, `useFilms.js` | chargement + états         |
| `src/components/` (formulaire, boutons, dialogue, `Icon`, `Loader`…) | formulaires et actions |
| `src/pages/AddFilmPage.jsx`, `EditFilmPage.jsx` | pages des formulaires          |
| `src/utils/`                            | validation, routes, genres…            |
| `src/styles/forms.css`, `dialog.css`, `notifications.css` | styles               |

Les styles utilisent les mêmes variables CSS que l'interface MYfilm
(`--color-accent`, `--color-surface`, `--radius-md`…), définies dans `src/index.css`.

## 5. Vérifications après intégration

- [ ] l'API est lancée (`npm start` dans `api-films`) ;
- [ ] la liste des films s'affiche depuis l'API ;
- [ ] ajout → redirection vers `/films` + message de succès ;
- [ ] modification → champs préremplis, redirection vers `/films/:id` ;
- [ ] suppression → confirmation, puis le film disparaît ;
- [ ] API arrêtée → message « Impossible de contacter l'API » et bouton Réessayer.
