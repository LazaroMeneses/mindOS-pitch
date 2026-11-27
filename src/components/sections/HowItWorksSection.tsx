import React from 'react';
import { Compass, Network, PenLine } from 'lucide-react';
import { HOW_IT_WORKS_STEPS, StepItem } from '../../data/mindosData';
import { Container } from '../ui/Container';
import { Reveal } from '../ui/Reveal';
import { SectionHeader } from '../ui/SectionHeader';

const iconMap: Record<StepItem['icon'], React.ReactNode> = {
  'pen-line': <PenLine className="h-4.5 w-4.5" aria-hidden="true" />,
  network: <Network className="h-4.5 w-4.5" aria-hidden="true" />,
  compass: <Compass className="h-4.5 w-4.5" aria-hidden="true" />,
};

export const HowItWorksSection: React.FC = () => {
  return (
    <section
      id="como-funciona"
      aria-labelledby="how-it-works-heading"
      className="border-t border-hairline py-24 sm:py-32"
    >
      <Container>
        <Reveal>
          <SectionHeader
            headingId="how-it-works-heading"
            eyebrow="Cómo funciona"
            title="De una nota suelta a criterio claro en tres pasos."
            description="Un ciclo simple y repetible diseñado para acompañar tu lectura, investigación y toma de decisiones diaria."
            align="center"
          />
        </Reveal>

        <div className="relative mt-16">
          {/* Desktop subtle horizontal connector */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-11 right-[16%] left-[16%] hidden h-px bg-hairline md:block"
          />

          <ol className="grid grid-cols-1 gap-5 md:grid-cols-3 lg:gap-6">
            {HOW_IT_WORKS_STEPS.map((step, idx) => (
              <Reveal key={step.number} delayMs={idx * 80}>
                <li className="relative flex h-full flex-col justify-between rounded-2xl border border-hairline bg-surface p-6 shadow-[var(--shadow-subtle)] transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-sage/45 hover:shadow-[var(--shadow-elevated)] sm:p-7">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex h-9 min-w-9 items-center justify-center rounded-xl bg-sage-soft px-2.5 text-[12.5px] font-semibold tabular-nums tracking-[0.02em] text-sage-dark">
                        {step.number}
                      </span>
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-hairline bg-canvas text-ink/80">
                        {iconMap[step.icon]}
                      </span>
                    </div>

                    <h3 className="mt-6 text-[19px] font-semibold tracking-[-0.02em] text-ink">
                      {step.title}
                    </h3>
                    <p className="mt-2.5 text-[14.5px] leading-[1.65] text-muted">
                      {step.description}
                    </p>
                  </div>

                  <div className="mt-7 border-t border-hairline pt-4">
                    <p className="text-[12.5px] font-medium text-ink/85">
                      {step.caption}
                    </p>
                    <p className="mt-0.5 text-[12px] text-muted">
                      {step.stageNote}
                    </p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
};
