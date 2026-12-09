import AddFilmButton from '../components/AddFilmButton.jsx';
import DeleteFilmButton from '../components/DeleteFilmButton.jsx';
import EditFilmButton from '../components/EditFilmButton.jsx';
import ErrorMessage from '../components/ErrorMessage.jsx';
import FilmRow from '../components/FilmRow.jsx';
import Loader from '../components/Loader.jsx';
import PageHeader from '../components/PageHeader.jsx';
import { useFilms } from '../hooks/useFilms.js';
import '../styles/films.css';

function FilmsPage() {
  const { films, setFilms, loading, error, reload } = useFilms();

  function retirerFilm(id) {
    setFilms((liste) => liste.filter((film) => film.id !== id));
  }

  let content;
  if (loading) {
    content = <Loader label="Chargement des films…" />;
  } else if (error) {
    content = <ErrorMessage title="Impossible de charger les films" error={error} onRetry={reload} />;
  } else if (films.length === 0) {
    content = <p className="empty">Aucun film dans la base pour le moment.</p>;
  } else {
    content = (
      <ul className="film-list">
        {films.map((film) => (
          <FilmRow key={film.id} film={film}>
            <EditFilmButton id={film.id} className="btn btn--secondary btn--sm" />
            <DeleteFilmButton film={film} onDeleted={retirerFilm} className="btn btn--danger btn--sm" />
          </FilmRow>
        ))}
      </ul>
    );
  }

  return (
    <div className="container page">
      <PageHeader
        title="Gestion des films"
        subtitle={loading || error ? 'Données de l’API REST' : `${films.length} film(s) dans l’API`}
      >
        <AddFilmButton />
      </PageHeader>
      {content}
    </div>
  );
}

export default FilmsPage;
