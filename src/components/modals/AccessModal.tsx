import React, { useEffect, useRef, useState } from 'react';
import { Check, X } from 'lucide-react';
import { MindOSLogo } from '../brand/MindOSLogo';
import { Button } from '../ui/Button';

interface AccessModalProps {
  open: boolean;
  onClose: () => void;
}

export const AccessModal: React.FC<AccessModalProps> = ({ open, onClose }) => {
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('Producto y diseño');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!open) {
      setSubmitted(false);
      setEmail('');
      setError('');
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const timer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 30);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
      window.clearTimeout(timer);
    };
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = email.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(trimmed)) {
      setError('Introduce un correo electrónico válido.');
      return;
    }

    setError('');
    setSubmitted(true);
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setEmail('');
    setError('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="access-modal-title"
    >
      <div
        className="fixed inset-0 bg-ink/25 backdrop-blur-[2px] transition-opacity"
        onClick={handleResetAndClose}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-[440px] rounded-2xl border border-hairline bg-surface p-6 shadow-[var(--shadow-frame)] sm:p-7">
        <div className="flex items-start justify-between gap-4">
          <MindOSLogo variant="horizontal" tone="sage" size="sm" />
          <button
            type="button"
            onClick={handleResetAndClose}
            aria-label="Cerrar ventana"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-muted transition-colors hover:bg-canvas hover:text-ink cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {submitted ? (
          <div className="mt-6">
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-sage-soft text-sage-dark">
              <Check className="h-5 w-5" />
            </div>
            <h3
              id="access-modal-title"
              className="mt-4 text-[20px] font-semibold tracking-[-0.02em] text-ink"
            >
              Solicitud recibida
            </h3>
            <p className="mt-2 text-[14.5px] leading-[1.6] text-muted">
              Hemos anotado <span className="font-medium text-ink">{email}</span>{' '}
              para el perfil <span className="font-medium text-ink">{role}</span>.
              Te escribiremos cuando abramos las próximas invitaciones privadas.
            </p>
            <div className="mt-6">
              <Button
                variant="primary"
                className="w-full"
                onClick={handleResetAndClose}
              >
                Volver a MindOS
              </Button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="mt-6">
            <h3
              id="access-modal-title"
              className="text-[21px] font-semibold tracking-[-0.025em] text-ink"
            >
              Solicitar acceso anticipado
            </h3>
            <p className="mt-2 text-[14.5px] leading-[1.6] text-muted">
              MindOS está en desarrollo activo. Déjanos tu correo para recibir
              invitación cuando abramos el acceso privado.
            </p>

            <div className="mt-5 space-y-4">
              <div>
                <label
                  htmlFor="modal-email"
                  className="block text-[13px] font-medium text-ink"
                >
                  Correo electrónico
                </label>
                <input
                  ref={inputRef}
                  id="modal-email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder="tu@correo.com"
                  aria-invalid={Boolean(error)}
                  aria-describedby={error ? 'modal-email-error' : undefined}
                  className="mt-1.5 h-10 w-full rounded-xl border border-hairline bg-canvas/60 px-3.5 text-[14px] text-ink placeholder:text-muted/80 transition-colors focus:border-sage-dark focus:bg-surface focus:outline-none"
                />
                {error && (
                  <p
                    id="modal-email-error"
                    className="mt-1.5 text-[12.5px] text-sage-dark"
                  >
                    {error}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="modal-role"
                  className="block text-[13px] font-medium text-ink"
                >
                  Uso principal
                </label>
                <select
                  id="modal-role"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="mt-1.5 h-10 w-full rounded-xl border border-hairline bg-canvas/60 px-3 text-[14px] text-ink transition-colors focus:border-sage-dark focus:bg-surface focus:outline-none"
                >
                  <option value="Producto y diseño">Producto y diseño</option>
                  <option value="Investigación y escritura">
                    Investigación y escritura
                  </option>
                  <option value="Ingeniería y estrategia">
                    Ingeniería y estrategia
                  </option>
                  <option value="Estudio y conocimiento personal">
                    Estudio y conocimiento personal
                  </option>
                </select>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-end gap-2.5">
              <Button
                type="button"
                variant="ghost"
                onClick={handleResetAndClose}
              >
                Cancelar
              </Button>
              <Button type="submit" variant="primary">
                Unirme a la lista
              </Button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
