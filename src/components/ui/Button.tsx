import React from 'react';

type ButtonVariant = 'primary' | 'secondary' | 'ghost';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  asLinkHref?: string;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-sage text-white hover:bg-sage-dark active:bg-sage-dark border border-sage-dark/15 shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_1px_2px_rgba(32,37,34,0.10)] hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_4px_12px_-4px_rgba(96,122,99,0.45)] hover:-translate-y-[0.5px] active:translate-y-0',
  secondary:
    'bg-surface text-ink hover:border-sage/45 hover:bg-surface border border-hairline shadow-[0_1px_2px_rgba(32,37,34,0.04)] hover:shadow-[0_4px_12px_-6px_rgba(32,37,34,0.10)] hover:-translate-y-[0.5px] active:translate-y-0',
  ghost:
    'bg-transparent text-ink/80 hover:text-ink hover:bg-sage-soft/55 border border-transparent',
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'h-9 px-3.5 text-[13.5px] rounded-xl gap-1.5',
  md: 'h-10 px-4.5 text-[14px] rounded-xl gap-2',
  lg: 'h-11.5 px-6 text-[14.5px] rounded-xl gap-2',
};

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  asLinkHref,
  className = '',
  children,
  ...props
}) => {
  const base =
    'group inline-flex items-center justify-center font-medium tracking-[-0.01em] transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap';
  const combined = `${base} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`;

  if (asLinkHref) {
    return (
      <a href={asLinkHref} className={combined}>
        {children}
      </a>
    );
  }

  return (
    <button className={combined} {...props}>
      {children}
    </button>
  );
};
