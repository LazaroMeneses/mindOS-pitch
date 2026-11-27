import React from 'react';

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  headingId?: string;
  className?: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  eyebrow,
  title,
  description,
  align = 'left',
  headingId,
  className = '',
}) => {
  const isCenter = align === 'center';

  return (
    <div
      className={`${
        isCenter ? 'mx-auto max-w-[760px] text-center' : 'max-w-[740px]'
      } ${className}`}
    >
      <p
        className={`inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.09em] text-sage-dark ${
          isCenter ? 'justify-center' : ''
        }`}
      >
        <span
          className="h-1.5 w-1.5 rounded-full bg-sage"
          aria-hidden="true"
        />
        {eyebrow}
      </p>
      <h2
        id={headingId}
        className="mt-3.5 text-balance text-[30px] font-semibold leading-[1.12] tracking-[-0.032em] text-ink sm:text-[40px]"
      >
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-pretty text-[16px] leading-[1.65] text-muted sm:text-[17.5px]">
          {description}
        </p>
      )}
    </div>
  );
};
