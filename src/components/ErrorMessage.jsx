import Icon from './Icon.jsx';
import '../styles/feedback.css';

function ErrorMessage({ title = 'Une erreur est survenue', error, onRetry, children }) {
  return (
    <div className="feedback feedback--error" role="alert">
      <span className="feedback__icon">
        <Icon name="alert" size={26} />
      </span>
      <h2 className="feedback__title">{title}</h2>
      {error?.message && <p className="feedback__text">{error.message}</p>}
      <div className="feedback__actions">
        {onRetry && (
          <button type="button" className="btn btn--primary" onClick={onRetry}>
            <Icon name="refresh" size={18} />
            Réessayer
          </button>
        )}
        {children}
      </div>
    </div>
  );
}

export default ErrorMessage;
