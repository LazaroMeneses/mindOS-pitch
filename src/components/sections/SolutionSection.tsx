import React from 'react';
import {
  BookMarked,
  Check,
  Lightbulb,
  StickyNote,
  Users,
} from 'lucide-react';
import { SOLUTION_PILLARS } from '../../data/mindosData';
import { MindOSLogo } from '../brand/MindOSLogo';
import { Badge } from '../ui/Badge';
import { Container } from '../ui/Container';
import { Reveal } from '../ui/Reveal';
import { SectionHeader } from '../ui/SectionHeader';

const INPUT_SOURCES = [
  { label: 'Notas rápidas', icon: StickyNote },
  { label: 'Lecturas', icon: BookMarked },
  { label: 'Reuniones', icon: Users },
  { label: 'Ideas sueltas', icon: Lightbulb },
];

const ConnectorStem: React.FC = () => (
  <div
    className="flex flex-col items-center py-2"
    aria-hidden="true"
  >
    <span className="h-1.5 w-1.5 rounded-full bg-sage/50" />
    <span className="h-5 w-px bg-sage/45" />
    <span className="h-1.5 w-1.5 rounded-full bg-sage" />
  </div>
);

export const SolutionSection: React.FC = () => {
  return (
    <section
      id="solucion"
      aria-labelledby="solution-heading"
      className="border-t border-hairline py-24 sm:py-32"
    >
      <Container>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-6">
            <SectionHeader
              headingId="solution-heading"
              eyebrow="La solución"
              title="Un espacio centralizado para todo tu conocimiento personal."
              description="MindOS reúne en una sola superficie clara lo que lees, investigas y decides, reemplazando carpetas dispersas por relaciones comprensibles."
            />

            <ul className="mt-9 space-y-6">
              {SOLUTION_PILLARS.map((pillar) => (
                <li key={pillar.title} className="flex items-start gap-4">
                  <span
                    className="mt-0.5 inline-flex h-6.5 w-6.5 shrink-0 items-center justify-center rounded-full bg-sage-soft text-sage-dark"
                    aria-hidden="true"
                  >
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  <div>
                    <h3 className="text-[16px] font-semibold tracking-[-0.015em] text-ink">
                      {pillar.title}
                    </h3>
                    <p className="mt-1.5 text-[14.5px] leading-[1.65] text-muted">
                      {pillar.description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delayMs={100} className="lg:col-span-6">
            <div className="rounded-3xl border border-hairline bg-surface p-6 shadow-[var(--shadow-elevated)] sm:p-8">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11.5px] font-semibold uppercase tracking-[0.08em] text-muted">
                  Arquitectura conceptual
                </span>
                <Badge tone="neutral">Flujo de conocimiento</Badge>
              </div>

              {/* Stage 1: Inputs */}
              <div className="mt-6 rounded-2xl border border-hairline bg-canvas/75 p-4">
                <p className="text-[12px] font-medium text-muted">
                  1. Entradas cotidianas
                </p>
                <div className="mt-3 grid grid-cols-2 gap-2">
                  {INPUT_SOURCES.map(({ label, icon: Icon }) => (
                    <div
                      key={label}
                      className="flex items-center gap-2 rounded-xl border border-hairline bg-surface px-3 py-2.5 text-[13px] font-medium text-ink transition-colors hover:border-sage/45"
                    >
                      <Icon
                        className="h-3.5 w-3.5 shrink-0 text-sage-dark"
                        aria-hidden="true"
                      />
                      <span>{label}</span>
                    </div>
                  ))}
                </div>
              </div>

              <ConnectorStem />

              {/* Stage 2: MindOS Hub */}
              <div className="rounded-2xl border border-sage/30 bg-sage-soft/55 p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <MindOSLogo variant="horizontal" tone="sage" size="sm" />
                  <span className="rounded-full bg-surface px-2.5 py-0.5 text-[11.5px] font-medium text-sage-dark shadow-[0_1px_1px_rgba(32,37,34,0.04)]">
                    Espacio unificado
                  </span>
                </div>
                <p className="mt-3 text-[13.5px] leading-[1.6] text-ink/80">
                  Organización por colecciones, etiquetas y enlaces directos en
                  una interfaz libre de distracciones.
                </p>
                <div className="mt-3.5 flex flex-wrap gap-1.5">
                  {['Bandeja rápida', 'Colecciones', 'Vínculos'].map((tag) => (
                    <span
                      key={tag}
                      className="rounded-lg bg-surface/95 px-2.5 py-1 text-[12px] font-medium text-ink/80"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <ConnectorStem />

              {/* Stage 3: Outcomes */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="rounded-2xl border border-hairline bg-canvas/65 p-4">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-[13.5px] font-semibold text-ink">
                      Recuperación directa
                    </p>
                    <span className="h-2 w-2 rounded-full bg-sage-dark" />
                  </div>
                  <p className="mt-1.5 text-[12.5px] leading-[1.55] text-muted">
                    Acceso claro a tus colecciones y notas relacionadas sin
                    fricción.
                  </p>
                </div>

                <div className="rounded-2xl border border-hairline bg-canvas/65 p-4">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-[13.5px] font-semibold text-ink">
                      Contexto asistido
                    </p>
                    <span className="rounded-full border border-hairline bg-surface px-2 py-0.5 text-[10.5px] font-medium text-muted">
                      IA · En desarrollo
                    </span>
                  </div>
                  <p className="mt-1.5 text-[12.5px] leading-[1.55] text-muted">
                    Síntesis y sugerencias semánticas planificadas en el motor.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
};
