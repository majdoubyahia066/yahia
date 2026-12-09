import { request } from './apiClient.js';

const RESOURCE = '/movies';

function preparerFilm(film) {
  return {
    titre: film.titre.trim(),
    realisateur: film.realisateur.trim(),
    genre: film.genre,
    annee: Number(film.annee),
    duree: Number(film.duree),
    note: Number(film.note),
    affiche: film.affiche.trim(),
  };
}

function cheminFilm(id) {
  return `${RESOURCE}/${encodeURIComponent(id)}`;
}

export async function getFilms() {
  return request(RESOURCE);
}

export async function getFilmById(id) {
  return request(cheminFilm(id));
}

export async function createFilm(film) {
  return request(RESOURCE, { method: 'POST', body: preparerFilm(film) });
}

export async function updateFilm(id, film) {
  return request(cheminFilm(id), { method: 'PUT', body: preparerFilm(film) });
}

export async function deleteFilm(id) {
  await request(cheminFilm(id), { method: 'DELETE' });
}
