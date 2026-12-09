import { Link } from 'react-router-dom';
import Icon from './Icon.jsx';
import Poster from './Poster.jsx';
import { formatDuree, formatNote } from '../utils/format.js';
import { filmUrl } from '../utils/routes.js';

function FilmRow({ film, children }) {
  return (
    <li className="film-row">
      <Poster src={film.affiche} title={film.titre} className="film-row__poster" />

      <div className="film-row__main">
        <Link to={filmUrl(film.id)} className="film-row__title">
          {film.titre}
        </Link>
        <p className="film-row__meta">
          {film.realisateur} · {film.annee} · {formatDuree(film.duree)}
        </p>
      </div>

      <span className="chip">{film.genre}</span>

      <span className="film-row__rating" aria-label={`Note : ${formatNote(film.note)} sur 10`}>
        <Icon name="star" size={14} filled />
        {formatNote(film.note)}
      </span>

      {children && <div className="film-row__actions">{children}</div>}
    </li>
  );
}

export default FilmRow;
