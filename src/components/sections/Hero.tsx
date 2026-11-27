import React from 'react';
import { ArrowDown, ArrowRight, Compass, FolderKanban, Zap } from 'lucide-react';
import { HERO_PILLARS } from '../../data/mindosData';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { Container } from '../ui/Container';

interface HeroProps {
  onOpenAccess: () => void;
}

const PILLAR_ICONS = [Zap, FolderKanban, Compass] as const;

export const Hero: React.FC<HeroProps> = ({ onOpenAccess }) => {
  return (
    <section
      id="inicio"
      aria-labelledby="hero-heading"
      className="hero-ambient relative pt-16 pb-20 sm:pt-24 sm:pb-28 lg:pt-28 lg:pb-32"
    >
      <Container>
        <div className="mx-auto max-w-[780px] text-center">
          <div className="animate-fade-up flex justify-center">
            <Badge tone="sage" dot>
              Acceso anticipado · En desarrollo activo
            </Badge>
          </div>

          <h1
            id="hero-heading"
            className="animate-fade-up-delay-1 mt-7 text-balance text-[40px] font-semibold leading-[1.04] tracking-[-0.04em] text-ink sm:text-[56px] lg:text-[66px]"
          >
            Tu conocimiento personal, ordenado para{' '}
            <span className="text-sage-dark">pensar mejor.</span>
          </h1>

          <p className="animate-fade-up-delay-2 mx-auto mt-6 max-w-[600px] text-pretty text-[17px] leading-[1.64] text-muted sm:text-[19px]">
            MindOS es un segundo cerebro digital impulsado por inteligencia
            artificial para capturar ideas sin fricción, conectar aprendizajes y
            recuperar lo importante justo cuando lo necesitas.
          </p>

          <div className="animate-fade-up-delay-2 mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button size="lg" variant="primary" onClick={onOpenAccess}>
              Solicitar acceso anticipado
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Button>
            <Button size="lg" variant="secondary" asLinkHref="#como-funciona">
              Ver cómo funciona
              <ArrowDown
                className="h-3.5 w-3.5 text-sage-dark transition-transform duration-200 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </Button>
          </div>

          <p className="animate-fade-up-delay-2 mt-6 text-[13px] tracking-[-0.005em] text-muted">
            Sin carpetas infinitas · Interfaz serena · Diseñado para trabajo profundo
          </p>
        </div>

        {/* Architectural Pillars Bar */}
        <div className="animate-fade-up-delay-3 mx-auto mt-16 max-w-[960px] sm:mt-20">
          <div className="grid grid-cols-1 divide-y divide-hairline overflow-hidden rounded-2xl border border-hairline bg-surface shadow-[var(--shadow-subtle)] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {HERO_PILLARS.map((pillar, index) => {
              const Icon = PILLAR_ICONS[index];
              return (
                <div
                  key={pillar.title}
                  className="flex items-start gap-3.5 p-5 sm:p-6"
                >
                  <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sage-soft text-sage-dark">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="text-left">
                    <h2 className="text-[14.5px] font-semibold tracking-[-0.015em] text-ink">
                      {pillar.title}
                    </h2>
                    <p className="mt-1 text-[13.5px] leading-[1.55] text-muted">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
};
