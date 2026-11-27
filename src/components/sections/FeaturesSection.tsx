import React from 'react';
import {
  Folder,
  GitBranch,
  History,
  Link2,
  Plus,
  Search,
  Zap,
} from 'lucide-react';
import {
  FEATURE_ITEMS,
  FeatureItem,
  FeatureStage,
} from '../../data/mindosData';
import { MindOSLogo } from '../brand/MindOSLogo';
import { Badge } from '../ui/Badge';
import { Container } from '../ui/Container';
import { Reveal } from '../ui/Reveal';
import { SectionHeader } from '../ui/SectionHeader';

const iconMap: Record<FeatureItem['icon'], React.ReactNode> = {
  zap: <Zap className="h-4.5 w-4.5" aria-hidden="true" />,
  folder: <Folder className="h-4.5 w-4.5" aria-hidden="true" />,
  history: <History className="h-4.5 w-4.5" aria-hidden="true" />,
  search: <Search className="h-4.5 w-4.5" aria-hidden="true" />,
  'git-branch': <GitBranch className="h-4.5 w-4.5" aria-hidden="true" />,
};

function getBadgeTone(stage: FeatureStage): 'sage' | 'outline' {
  return stage === 'core' ? 'sage' : 'outline';
}

const FeatureMicroPreview: React.FC<{ id: string }> = ({ id }) => {
  switch (id) {
    case 'captura':
      return (
        <div
          aria-hidden="true"
          className="mt-6 rounded-xl border border-hairline bg-canvas/80 p-3.5"
        >
          <div className="flex items-center justify-between gap-2 rounded-xl border border-hairline bg-surface px-3 py-2.5 shadow-[0_1px_2px_rgba(32,37,34,0.03)]">
            <span className="truncate text-[12.5px] text-ink/80">
              Anotar decisión sobre arquitectura de colecciones...
            </span>
            <span className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-sage px-2.5 py-1 text-[11px] font-medium text-white">
              <Plus className="h-3 w-3" />
              Guardar
            </span>
          </div>
          <div className="mt-2.5 flex items-center justify-between px-1 text-[11.5px] text-muted">
            <div className="flex items-center gap-1.5">
              <span className="rounded-md bg-sage-soft px-1.5 py-0.5 text-[11px] font-medium text-sage-dark">
                #producto
              </span>
              <span className="rounded-md bg-surface px-1.5 py-0.5 text-[11px] text-ink/70">
                Bandeja rápida
              </span>
            </div>
            <span className="rounded border border-hairline bg-surface px-1.5 py-0.5 font-mono text-[10px] text-muted">
              ⌘ K
            </span>
          </div>
        </div>
      );

    case 'organizacion':
      return (
        <div
          aria-hidden="true"
          className="mt-6 rounded-xl border border-hairline bg-canvas/80 p-3.5"
        >
          <div className="flex flex-wrap gap-1.5">
            {['Producto', 'Investigación', 'Decisiones', 'Lecturas'].map(
              (col, i) => (
                <span
                  key={col}
                  className={`rounded-lg px-2.5 py-1 text-[12px] font-medium ${
                    i === 0 || i === 2
                      ? 'bg-sage-soft text-sage-dark'
                      : 'border border-hairline bg-surface text-ink/75'
                  }`}
                >
                  {col}
                </span>
              )
            )}
          </div>
          <div className="mt-3 flex items-center justify-between rounded-lg border border-hairline bg-surface px-3 py-2 text-[11.5px]">
            <span className="truncate font-medium text-ink">
              Principios de arquitectura
            </span>
            <span className="shrink-0 text-muted">2 colecciones</span>
          </div>
        </div>
      );

    case 'memoria':
      return (
        <div
          aria-hidden="true"
          className="mt-6 rounded-xl border border-hairline bg-canvas/80 p-3.5 text-[12px]"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="font-medium text-sage-dark">Contexto recuperado</span>
            <span className="text-[11px] text-muted">Hace 12 días</span>
          </div>
          <p className="mt-1.5 leading-[1.55] text-ink/80">
            “Criterios clave anotados en Decisiones sobre simplicidad.”
          </p>
        </div>
      );

    case 'busqueda':
      return (
        <div
          aria-hidden="true"
          className="mt-6 space-y-2 rounded-xl border border-hairline bg-canvas/80 p-3.5"
        >
          <div className="flex items-center gap-2 rounded-lg border border-hairline bg-surface px-2.5 py-2 text-[12px]">
            <Search className="h-3.5 w-3.5 shrink-0 text-sage-dark" />
            <span className="truncate text-ink/85">
              “fricción al organizar notas”
            </span>
          </div>
          <div className="flex items-center justify-between px-1 text-[11px] text-muted">
            <span className="truncate text-ink/75">
              Entrevistas · Flujo de captura
            </span>
            <span className="shrink-0 text-sage-dark">Relevante</span>
          </div>
        </div>
      );

    case 'conexiones':
      return (
        <div
          aria-hidden="true"
          className="mt-6 rounded-xl border border-hairline bg-canvas/80 p-3.5"
        >
          <div className="flex flex-wrap items-center gap-1.5 text-[11.5px]">
            <MindOSLogo variant="symbol" tone="sage" size="sm" decorative />
            <span className="rounded-lg bg-surface px-2 py-1 font-medium text-ink shadow-[0_1px_1px_rgba(32,37,34,0.04)]">
              Principios
            </span>
            <Link2 className="h-3.5 w-3.5 text-sage-dark" />
            <span className="rounded-lg bg-sage-soft px-2 py-1 font-medium text-sage-dark">
              Decisiones
            </span>
          </div>
        </div>
      );

    default:
      return null;
  }
};

export const FeaturesSection: React.FC = () => {
  return (
    <section
      id="funcionalidades"
      aria-labelledby="features-heading"
      className="border-t border-hairline py-24 sm:py-32"
    >
      <Container>
        <Reveal>
          <SectionHeader
            headingId="features-heading"
            eyebrow="Funcionalidades"
            title="Pensado para capturar, ordenar y recuperar sin ruido."
            description="Cinco pilares diseñados para trabajar juntos con calma: una base sólida de organización personal complementada por capacidades de IA en desarrollo."
          />
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-6 lg:gap-6">
          {FEATURE_ITEMS.map((feature, idx) => (
            <Reveal
              key={feature.id}
              delayMs={idx * 55}
              className={feature.featured ? 'md:col-span-3' : 'md:col-span-2'}
            >
              <article className="flex h-full flex-col justify-between rounded-2xl border border-hairline bg-surface p-6 shadow-[var(--shadow-subtle)] transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-sage/45 hover:shadow-[var(--shadow-elevated)] sm:p-7">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2.5">
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-sage-soft text-sage-dark">
                      {iconMap[feature.icon]}
                    </div>
                    <Badge
                      tone={getBadgeTone(feature.stage)}
                      dot={feature.stage === 'core'}
                    >
                      {feature.stageLabel}
                    </Badge>
                  </div>

                  <h3 className="mt-5 text-[18.5px] font-semibold tracking-[-0.02em] text-ink">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-[14.5px] leading-[1.64] text-muted">
                    {feature.description}
                  </p>

                  <FeatureMicroPreview id={feature.id} />
                </div>

                <p className="mt-5 border-t border-hairline pt-4 text-[12.5px] leading-[1.55] text-muted">
                  {feature.detailNote}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
};
