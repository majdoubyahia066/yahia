import { useCallback } from 'react';
import { getFilmById } from '../services/filmService.js';
import { useFetch } from './useFetch.js';

export function useFilm(id) {
  const load = useCallback(() => getFilmById(id), [id]);
  const { data, loading, error, reload } = useFetch(load);
  return { film: data, loading, error, reload };
}
