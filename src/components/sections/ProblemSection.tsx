import React from 'react';
import { ChevronRight, Clock, FolderX, Layers } from 'lucide-react';
import { PROBLEM_ITEMS, ProblemItem } from '../../data/mindosData';
import { Container } from '../ui/Container';
import { Reveal } from '../ui/Reveal';
import { SectionHeader } from '../ui/SectionHeader';

const iconMap: Record<ProblemItem['icon'], React.ReactNode> = {
  layers: <Layers className="h-4.5 w-4.5" aria-hidden="true" />,
  clock: <Clock className="h-4.5 w-4.5" aria-hidden="true" />,
  'folder-x': <FolderX className="h-4.5 w-4.5" aria-hidden="true" />,
};

const ProblemVisual: React.FC<{ id: string }> = ({ id }) => {
  if (id === 'dispersa') {
    return (
      <div
        aria-hidden="true"
        className="mt-6 flex flex-wrap items-center gap-1.5 rounded-xl border border-hairline bg-canvas/75 p-3"
      >
        {['Mensajes', 'Marcadores', 'Documentos', 'Notas sueltas'].map(
          (chip) => (
            <span
              key={chip}
              className="rounded-lg border border-hairline bg-surface px-2.5 py-1 text-[11.5px] font-medium text-ink/75"
            >
              {chip}
            </span>
          )
        )}
      </div>
    );
  }

  if (id === 'olvidadas') {
    return (
      <div
        aria-hidden="true"
        className="mt-6 space-y-1.5 rounded-xl border border-hairline bg-canvas/75 p-3"
      >
        <div className="flex items-center justify-between rounded-lg bg-surface px-2.5 py-1.5 text-[11.5px]">
          <span className="truncate font-medium text-ink/75">
            Notas de lectura · Estrategia
          </span>
          <span className="shrink-0 text-muted">Hace 3 meses</span>
        </div>
        <div className="flex items-center justify-between rounded-lg bg-surface/65 px-2.5 py-1.5 text-[11.5px] opacity-65">
          <span className="truncate text-ink/70">Idea para proyecto</span>
          <span className="shrink-0 text-muted">Sin contexto</span>
        </div>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="mt-6 rounded-xl border border-hairline bg-canvas/75 p-3"
    >
      <div className="flex flex-wrap items-center gap-1 text-[11.5px] text-muted">
        <span className="rounded-md bg-surface px-2 py-0.5 text-ink/75">
          Carpetas
        </span>
        <ChevronRight className="h-3 w-3" />
        <span className="rounded-md bg-surface px-2 py-0.5 text-ink/75">
          Varios
        </span>
        <ChevronRight className="h-3 w-3" />
        <span className="rounded-md bg-surface px-2 py-0.5 text-ink/75">
          Notas_v2
        </span>
      </div>
      <p className="mt-2 px-0.5 text-[11px] text-muted">
        Misma idea repetida en 3 carpetas distintas
      </p>
    </div>
  );
};

export const ProblemSection: React.FC = () => {
  return (
    <section
      id="problema"
      aria-labelledby="problem-heading"
      className="border-t border-hairline py-24 sm:py-32"
    >
      <Container>
        <Reveal>
          <SectionHeader
            headingId="problem-heading"
            eyebrow="El problema"
            title="Las buenas ideas se pierden entre demasiadas herramientas."
            description="Guardar información hoy toma un segundo, pero recuperarla con contexto cuando necesitas pensar, escribir o decidir sigue siendo un trabajo manual agotador."
          />
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-3 lg:gap-6">
          {PROBLEM_ITEMS.map((item, idx) => (
            <Reveal key={item.id} delayMs={idx * 75}>
              <article className="flex h-full flex-col justify-between rounded-2xl border border-hairline bg-surface p-6 shadow-[var(--shadow-subtle)] transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-sage/45 hover:shadow-[var(--shadow-elevated)] sm:p-7">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-sage-soft text-sage-dark">
                      {iconMap[item.icon]}
                    </div>
                    <span className="text-[12px] font-medium tabular-nums text-muted/75">
                      {item.number}
                    </span>
                  </div>

                  <h3 className="mt-5 text-[18.5px] font-semibold tracking-[-0.02em] text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-[14.5px] leading-[1.65] text-muted">
                    {item.description}
                  </p>

                  <ProblemVisual id={item.id} />
                </div>

                <p className="mt-6 border-t border-hairline pt-4 text-[12.5px] font-medium text-ink/75">
                  {item.detail}
                </p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delayMs={180}>
          <div className="mt-7 rounded-2xl border border-hairline bg-surface px-6 py-5 shadow-[var(--shadow-subtle)]">
            <div className="border-l-2 border-sage pl-4">
              <p className="text-[14.5px] leading-[1.65] text-muted sm:text-[15.5px]">
                <span className="font-semibold text-ink">El reto real:</span> no
                falta espacio para almacenar archivos; falta un entorno sereno
                donde cada idea conserve su contexto y vuelva a aportar criterio
                con el paso del tiempo.
              </p>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
};
