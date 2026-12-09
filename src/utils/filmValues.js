export const FILM_VIDE = {
  titre: '',
  realisateur: '',
  genre: '',
  annee: '',
  duree: '',
  note: '',
  affiche: '',
};

export function filmVersValeurs(film) {
  return {
    titre: film.titre ?? '',
    realisateur: film.realisateur ?? '',
    genre: film.genre ?? '',
    annee: String(film.annee ?? ''),
    duree: String(film.duree ?? ''),
    note: String(film.note ?? ''),
    affiche: film.affiche ?? '',
  };
}

export function valeursVersFilm(valeurs) {
  return {
    titre: valeurs.titre.trim(),
    realisateur: valeurs.realisateur.trim(),
    genre: valeurs.genre,
    annee: Number(valeurs.annee),
    duree: Number(valeurs.duree),
    note: Number(String(valeurs.note).replace(',', '.')),
    affiche: valeurs.affiche.trim(),
  };
}
