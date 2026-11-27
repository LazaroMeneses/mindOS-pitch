import React from 'react';

type BadgeTone = 'sage' | 'neutral' | 'outline';

interface BadgeProps {
  children: React.ReactNode;
  tone?: BadgeTone;
  dot?: boolean;
  className?: string;
}

const toneClasses: Record<BadgeTone, string> = {
  sage: 'bg-sage-soft text-sage-dark border border-sage/20',
  neutral: 'bg-canvas text-ink/80 border border-hairline',
  outline: 'bg-surface text-muted border border-hairline',
};

export const Badge: React.FC<BadgeProps> = ({
  children,
  tone = 'sage',
  dot = false,
  className = '',
}) => {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[12px] font-medium leading-none tracking-[-0.005em] ${toneClasses[tone]} ${className}`}
    >
      {dot && (
        <span
          className={`h-1.5 w-1.5 rounded-full ${
            tone === 'sage' ? 'bg-sage-dark' : 'bg-muted'
          }`}
          aria-hidden="true"
        />
      )}
      {children}
    </span>
  );
};
