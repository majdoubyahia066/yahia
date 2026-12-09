import { useState } from 'react';
import Icon from './Icon.jsx';

function Poster({ src, title, className = '' }) {
  const [failedSrc, setFailedSrc] = useState(null);

  if (!src || failedSrc === src) {
    return (
      <div className={`poster poster--fallback ${className}`} role="img" aria-label={`Affiche indisponible : ${title}`}>
        <Icon name="film" size={28} />
      </div>
    );
  }

  return (
    <img
      className={`poster ${className}`}
      src={src}
      alt={`Affiche du film ${title}`}
      loading="lazy"
      onError={() => setFailedSrc(src)}
    />
  );
}

export default Poster;
