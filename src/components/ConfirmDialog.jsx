import { useEffect, useId, useRef } from 'react';
import Icon from './Icon.jsx';
import '../styles/dialog.css';

function ConfirmDialog({ title, message, confirmLabel, busy = false, error, onConfirm, onCancel }) {
  const dialogRef = useRef(null);
  const titleId = useId();
  const messageId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog.open) dialog.showModal();
  }, []);

  function handleCancel(event) {
    event.preventDefault();
    if (!busy) onCancel();
  }

  return (
    <dialog
      ref={dialogRef}
      className="dialog"
      aria-labelledby={titleId}
      aria-describedby={messageId}
      onCancel={handleCancel}
    >
      <span className="dialog__icon">
        <Icon name="trash" size={24} />
      </span>
      <h2 id={titleId} className="dialog__title">
        {title}
      </h2>
      <p id={messageId} className="dialog__message">
        {message}
      </p>

      {error && (
        <p className="dialog__error" role="alert">
          <Icon name="alert" size={16} />
          <span>
            <strong>La suppression a échoué.</strong> {error.message}
          </span>
        </p>
      )}

      <div className="dialog__actions">
        <button type="button" className="btn btn--ghost" onClick={onCancel} disabled={busy} autoFocus>
          Annuler
        </button>
        <button type="button" className="btn btn--danger-solid" onClick={onConfirm} disabled={busy}>
          {busy ? <span className="btn__spinner" aria-hidden="true" /> : <Icon name="trash" size={18} />}
          {busy ? 'Suppression…' : confirmLabel}
        </button>
      </div>
    </dialog>
  );
}

export default ConfirmDialog;
