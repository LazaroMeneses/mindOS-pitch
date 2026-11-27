import React from 'react';
import { ArrowDown, ArrowRight } from 'lucide-react';
import heroBgDesktop from '../../assets/hero-bg.jpg';
import heroBgMobile from '../../assets/hero-bg-mobile.jpg';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { Container } from '../ui/Container';

interface HeroProps {
  onOpenAccess: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenAccess }) => {
  return (
    <section
      id="inicio"
      aria-labelledby="hero-heading"
      className="relative isolate flex min-h-[82vh] items-center overflow-hidden py-28 sm:min-h-[76vh] sm:py-32 lg:py-40"
    >
      {/* Responsive animated background artwork & seamless canvas blends */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden select-none"
      >
        <picture className="block h-full w-full">
          <source media="(min-width: 768px)" srcSet={heroBgDesktop} />
          <img
            src={heroBgMobile}
            alt=""
            fetchPriority="high"
            decoding="async"
            className="animate-hero-bg h-full w-full object-cover object-center opacity-92"
          />
        </picture>
        {/* Soft center veil to guarantee crisp contrast across all viewports */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(56% 52% at 50% 48%, rgba(247, 247, 244, 0.72) 0%, rgba(247, 247, 244, 0.2) 72%, rgba(247, 247, 244, 0) 100%)',
          }}
        />
        {/* Seamless top blend with navbar */}
        <div className="absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-canvas/85 via-canvas/30 to-transparent md:h-24" />
        {/* Seamless bottom fade into page canvas */}
        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-canvas via-canvas/70 to-transparent md:h-36" />
      </div>

      <Container>
        <div className="mx-auto max-w-[780px] text-center">
          <div className="animate-fade-up flex justify-center">
            <Badge
              tone="sage"
              dot
              className="bg-sage-soft/90 backdrop-blur-sm"
            >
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

          <p className="animate-fade-up-delay-2 mx-auto mt-6 max-w-[600px] text-pretty text-[17px] leading-[1.64] text-ink/70 sm:text-[19px]">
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
            <Button
              size="lg"
              variant="secondary"
              asLinkHref="#como-funciona"
              className="bg-surface/90 backdrop-blur-sm"
            >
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
      </Container>
    </section>
  );
};
