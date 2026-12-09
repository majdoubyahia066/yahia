import { useState } from 'react';
import { Link } from 'react-router-dom';
import FormField from './FormField.jsx';
import Icon from './Icon.jsx';
import { valeursVersFilm } from '../utils/filmValues.js';
import { GENRES } from '../utils/genres.js';
import '../styles/forms.css';

function FilmForm({ initialValues, onSubmit, submitLabel, submittingLabel, errorTitle, cancelTo }) {
  const [values, setValues] = useState(initialValues);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);

  const genres =
    initialValues.genre && !GENRES.includes(initialValues.genre)
      ? [initialValues.genre, ...GENRES]
      : GENRES;

  function handleChange(event) {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (submitting) return;

    setSubmitting(true);
    setSubmitError(null);
    try {
      await onSubmit(valeursVersFilm(values));
    } catch (err) {
      setSubmitError(err);
      setSubmitting(false);
    }
  }

  function fieldProps(name) {
    return {
      id: `film-${name}`,
      name,
      value: values[name],
      onChange: handleChange,
      className: 'input',
    };
  }

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      {submitError && (
        <div className="form-alert" role="alert">
          <Icon name="alert" size={20} />
          <div>
            <p className="form-alert__title">{errorTitle}</p>
            <p>{submitError.message}</p>
          </div>
        </div>
      )}

      <fieldset className="form__section">
        <legend className="form__legend">Informations</legend>
        <div className="form__grid">
          <FormField id="film-titre" label="Titre" required>
            <input {...fieldProps('titre')} type="text" autoComplete="off" />
          </FormField>

          <div className="form__grid form__grid--2">
            <FormField id="film-realisateur" label="Réalisateur" required>
              <input {...fieldProps('realisateur')} type="text" autoComplete="off" />
            </FormField>

            <FormField id="film-genre" label="Genre" required>
              <select {...fieldProps('genre')}>
                <option value="">Choisir un genre…</option>
                {genres.map((genre) => (
                  <option key={genre} value={genre}>
                    {genre}
                  </option>
                ))}
              </select>
            </FormField>
          </div>
        </div>
      </fieldset>

      <fieldset className="form__section">
        <legend className="form__legend">Caractéristiques</legend>
        <div className="form__grid form__grid--3">
          <FormField id="film-annee" label="Année" required>
            <input {...fieldProps('annee')} type="text" inputMode="numeric" placeholder="2010" />
          </FormField>

          <FormField id="film-duree" label="Durée (minutes)" required>
            <input {...fieldProps('duree')} type="text" inputMode="numeric" placeholder="148" />
          </FormField>

          <FormField id="film-note" label="Note sur 10" required>
            <input {...fieldProps('note')} type="text" inputMode="decimal" placeholder="8,8" />
          </FormField>
        </div>
      </fieldset>

      <fieldset className="form__section">
        <legend className="form__legend">Affiche</legend>
        <FormField id="film-affiche" label="URL de l’affiche" required>
          <input {...fieldProps('affiche')} type="url" inputMode="url" placeholder="https://…" />
        </FormField>
      </fieldset>

      <div className="form__actions">
        <Link to={cancelTo} className="btn btn--ghost">
          Annuler
        </Link>
        <button type="submit" className="btn btn--primary" disabled={submitting}>
          {submitting ? <span className="btn__spinner" aria-hidden="true" /> : <Icon name="check" size={18} />}
          {submitting ? submittingLabel : submitLabel}
        </button>
      </div>
    </form>
  );
}

export default FilmForm;
