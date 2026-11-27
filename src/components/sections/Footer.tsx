import React from 'react';
import { NAV_LINKS } from '../../data/mindosData';
import { MindOSLogo } from '../brand/MindOSLogo';
import { Container } from '../ui/Container';

interface FooterProps {
  onOpenAccess: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenAccess }) => {
  return (
    <footer className="border-t border-hairline bg-canvas py-14">
      <Container>
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <a
              href="#inicio"
              aria-label="MindOS — Volver arriba"
              className="inline-flex items-center rounded-lg transition-opacity hover:opacity-85"
            >
              <MindOSLogo variant="horizontal" tone="sage" size="sm" />
            </a>
            <p className="mt-3 max-w-[360px] text-[13.5px] leading-[1.6] text-muted">
              Segundo cerebro digital para capturar, organizar, conectar y
              recuperar conocimientos personales con claridad.
            </p>
          </div>

          <nav
            aria-label="Enlaces del pie de página"
            className="flex flex-wrap items-center gap-x-6 gap-y-2.5"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[13.5px] font-medium text-muted transition-colors hover:text-ink"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={onOpenAccess}
              className="text-[13.5px] font-medium text-sage-dark transition-colors hover:text-ink cursor-pointer"
            >
              Acceso anticipado
            </button>
          </nav>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-3 border-t border-hairline pt-6 text-[12.5px] text-muted sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} MindOS. Todos los derechos reservados.</p>
          <p>Claridad para tu conocimiento personal.</p>
        </div>
      </Container>
    </footer>
  );
};
