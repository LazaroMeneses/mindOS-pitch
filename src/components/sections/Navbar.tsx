import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../../data/mindosData';
import { MindOSLogo } from '../brand/MindOSLogo';
import { Button } from '../ui/Button';
import { Container } from '../ui/Container';

interface NavbarProps {
  onOpenAccess: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenAccess }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHref, setActiveHref] = useState<string>('');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 14);
      if (window.scrollY < 180) {
        setActiveHref('');
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;

    const sectionIds = NAV_LINKS.map((link) => link.href.replace('#', ''));
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveHref(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: '-32% 0px -55% 0px', threshold: 0 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-200 ${
        scrolled || mobileOpen
          ? 'border-b border-hairline bg-canvas/88 backdrop-blur-md'
          : 'border-b border-transparent bg-canvas/70 backdrop-blur-sm'
      }`}
    >
      <a
        href="#contenido-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-surface focus:px-3.5 focus:py-2 focus:text-[13.5px] focus:font-medium focus:text-ink focus:shadow-md"
      >
        Saltar al contenido principal
      </a>

      <Container>
        <div className="flex h-[68px] items-center justify-between gap-4">
          <a
            href="#inicio"
            aria-label="MindOS — Inicio"
            className="inline-flex items-center rounded-lg py-1 transition-opacity hover:opacity-85"
          >
            <MindOSLogo variant="horizontal" tone="sage" size="md" />
          </a>

          <nav
            aria-label="Navegación principal"
            className="hidden items-center gap-1 md:flex"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeHref === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? 'location' : undefined}
                  className={`rounded-lg px-3.5 py-1.5 text-[14px] font-medium transition-colors duration-150 ${
                    isActive
                      ? 'bg-sage-soft/75 text-ink'
                      : 'text-ink/70 hover:bg-sage-soft/45 hover:text-ink'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          <div className="hidden items-center gap-2.5 md:flex">
            <Button variant="primary" size="sm" onClick={onOpenAccess}>
              Acceso anticipado
            </Button>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-hairline bg-surface text-ink transition-colors hover:bg-sage-soft/50 md:hidden cursor-pointer"
          >
            {mobileOpen ? (
              <X className="h-4.5 w-4.5" />
            ) : (
              <Menu className="h-4.5 w-4.5" />
            )}
          </button>
        </div>

        {mobileOpen && (
          <nav
            id="mobile-navigation"
            aria-label="Navegación móvil"
            className="border-t border-hairline py-4 md:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-3.5 py-2.5 text-[15px] font-medium text-ink/85 transition-colors hover:bg-sage-soft/60 hover:text-ink"
                >
                  {link.label}
                </a>
              ))}
            </div>
            <div className="mt-4 border-t border-hairline pt-4">
              <Button
                variant="primary"
                className="w-full"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenAccess();
                }}
              >
                Acceso anticipado
              </Button>
            </div>
          </nav>
        )}
      </Container>
    </header>
  );
};
