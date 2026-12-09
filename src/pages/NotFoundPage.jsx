import { Link } from 'react-router-dom';
import { ROUTES } from '../utils/routes.js';

function NotFoundPage() {
  return (
    <div className="container page not-found">
      <h1>Page introuvable</h1>
      <p>Cette page n’existe pas.</p>
      <Link to={ROUTES.films} className="btn btn--primary">
        Retour à la liste des films
      </Link>
    </div>
  );
}

export default NotFoundPage;
