import { getFilms } from '../services/filmService.js';
import { useFetch } from './useFetch.js';

export function useFilms() {
  const { data, setData, loading, error, reload } = useFetch(getFilms);
  return { films: data ?? [], setFilms: setData, loading, error, reload };
}
