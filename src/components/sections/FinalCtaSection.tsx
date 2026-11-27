import React, { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { MindOSLogo } from '../brand/MindOSLogo';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { Container } from '../ui/Container';
import { Reveal } from '../ui/Reveal';

export const FinalCtaSection: React.FC = () => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [submittedEmail, setSubmittedEmail] = useState('');

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = email.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(trimmed)) {
      setError('Introduce un correo electrónico válido.');
      return;
    }

    setError('');
    setSubmittedEmail(trimmed);
    setEmail('');
  };

  return (
    <section
      aria-labelledby="cta-heading"
      className="border-t border-hairline py-24 sm:py-32"
    >
      <Container>
        <Reveal>
          <div className="cta-ambient overflow-hidden rounded-3xl border border-hairline bg-surface px-6 py-14 text-center shadow-[var(--shadow-elevated)] sm:px-14 sm:py-20 lg:px-20">
            <div className="flex flex-col items-center gap-4">
              <MindOSLogo variant="stacked" tone="sage" size="sm" />
              <Badge tone="sage" dot>
                Acceso anticipado
              </Badge>
            </div>

            <h2
              id="cta-heading"
              className="mx-auto mt-6 max-w-[720px] text-balance text-[30px] font-semibold leading-[1.12] tracking-[-0.035em] text-ink sm:text-[42px]"
            >
              Empieza a construir tu segundo cerebro con calma.
            </h2>

            <p className="mx-auto mt-4 max-w-[600px] text-pretty text-[16px] leading-[1.64] text-muted sm:text-[17.5px]">
              MindOS está en desarrollo activo. Únete a la lista de acceso
              anticipado para probar las primeras versiones privadas y compartir
              tu feedback.
            </p>

            {submittedEmail ? (
              <div
                role="status"
                aria-live="polite"
                className="mx-auto mt-9 max-w-[520px] rounded-2xl border border-sage/30 bg-sage-soft/55 px-5 py-4 text-left"
              >
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sage text-white">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[14px] font-semibold text-ink">
                      Gracias por apuntarte
                    </p>
                    <p className="mt-1 text-[13.5px] leading-[1.55] text-ink/75">
                      Hemos registrado{' '}
                      <span className="font-medium text-ink">
                        {submittedEmail}
                      </span>{' '}
                      en la lista de acceso anticipado. Te avisaremos en cuanto
                      abramos las invitaciones privadas.
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="mx-auto mt-9 max-w-[540px]"
              >
                <div className="flex flex-col gap-2 rounded-2xl border border-hairline bg-canvas/85 p-1.5 transition-colors focus-within:border-sage-dark focus-within:bg-surface sm:flex-row sm:items-center">
                  <label htmlFor="cta-email" className="sr-only">
                    Correo electrónico
                  </label>
                  <input
                    id="cta-email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError('');
                    }}
                    placeholder="nombre@empresa.com"
                    aria-invalid={Boolean(error)}
                    aria-describedby={error ? 'cta-email-error' : undefined}
                    className="h-11 flex-1 rounded-xl bg-transparent px-3.5 text-[14.5px] text-ink placeholder:text-muted/85 focus:outline-none"
                  />
                  <Button type="submit" size="md" variant="primary" className="h-11 px-5">
                    Solicitar acceso
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Button>
                </div>

                {error && (
                  <p
                    id="cta-email-error"
                    className="mt-2.5 text-left text-[12.5px] text-sage-dark"
                  >
                    {error}
                  </p>
                )}

                <p className="mt-4 text-[12.5px] text-muted">
                  Sin ruido ni envíos innecesarios. Solo avisos relevantes del
                  acceso anticipado.
                </p>
              </form>
            )}
          </div>
        </Reveal>
      </Container>
    </section>
  );
};
