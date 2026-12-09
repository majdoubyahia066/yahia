import { Link, NavLink } from 'react-router-dom';
import { ROUTES } from '../utils/routes.js';

function Navbar() {
  return (
    <header className="navbar">
      <div className="container navbar__inner">
        <Link to={ROUTES.films} className="logo" aria-label="MYfilm, liste des films">
          <svg viewBox="0 0 64 64" width="34" height="34" aria-hidden="true">
            <rect width="64" height="64" rx="14" fill="var(--color-surface-2)" />
            <path d="M14 26h36v22a4 4 0 0 1-4 4H18a4 4 0 0 1-4-4V26z" fill="var(--color-accent)" />
            <path d="M13 17.5l34-6.5 1.5 7.8-34 6.5z" fill="var(--color-text)" />
            <path d="M28 33l10 6-10 6z" fill="var(--color-surface-2)" />
          </svg>
          <span>
            MY<span className="logo__accent">film</span>
          </span>
          <span className="logo__badge">Gestion</span>
        </Link>
        <nav aria-label="Navigation principale">
          <NavLink to={ROUTES.films} end className="navbar__link">
            Films
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
