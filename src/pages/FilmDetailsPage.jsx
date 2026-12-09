import { Link, useNavigate, useParams } from 'react-router-dom';
import DeleteFilmButton from '../components/DeleteFilmButton.jsx';
import EditFilmButton from '../components/EditFilmButton.jsx';
import ErrorMessage from '../components/ErrorMessage.jsx';
import Icon from '../components/Icon.jsx';
import Loader from '../components/Loader.jsx';
import Poster from '../components/Poster.jsx';
import { useFilm } from '../hooks/useFilm.js';
import { formatDuree, formatNote } from '../utils/format.js';
import { ROUTES } from '../utils/routes.js';
import '../styles/films.css';

function FilmDetailsPage() {
  const { id } = useParams();
  return <FilmDetails key={id} id={id} />;
}

function FilmDetails({ id }) {
  const navigate = useNavigate();
  const { film, loading, error, reload } = useFilm(id);

  if (loading) return <Loader label="Chargement du film…" />;

  if (error) {
    const introuvable = error.status === 404;
    return (
      <div className="container page">
        <ErrorMessage
          title={introuvable ? 'Film introuvable' : 'Impossible d’afficher ce film'}
          error={error}
          onRetry={introuvable ? undefined : reload}
        >
          <Link to={ROUTES.films} className="btn btn--ghost">
            <Icon name="arrow-left" size={18} />
            Retour à la liste
          </Link>
        </ErrorMessage>
      </div>
    );
  }

  const infos = [
    ['Réalisateur', film.realisateur],
    ['Genre', film.genre],
    ['Année', film.annee],
    ['Durée', formatDuree(film.duree)],
    ['Note', `${formatNote(film.note)} / 10`],
  ];

  return (
    <div className="container page">
      <Link to={ROUTES.films} className="back-link">
        <Icon name="arrow-left" size={18} />
        Retour à la liste
      </Link>

      <article className="details">
        <Poster src={film.affiche} title={film.titre} className="details__poster" />
        <div className="details__info">
          <h1 className="details__title">{film.titre}</h1>
          <dl className="details__list">
            {infos.map(([label, valeur]) => (
              <div key={label} className="details__item">
                <dt>{label}</dt>
                <dd>{valeur}</dd>
              </div>
            ))}
          </dl>
          <div className="details__actions">
            <EditFilmButton id={film.id} />
            <DeleteFilmButton film={film} onDeleted={() => navigate(ROUTES.films)} />
          </div>
        </div>
      </article>
    </div>
  );
}

export default FilmDetailsPage;
