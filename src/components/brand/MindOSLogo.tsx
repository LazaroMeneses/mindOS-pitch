import React from 'react';
import horizontalDark from '../../assets/brand/mindOS-horizontal-dark.png';
import horizontalMonoSage from '../../assets/brand/mindOS-horizontal-mono-sage.png';
import horizontalSage from '../../assets/brand/mindOS-horizontal-sage.png';
import horizontalWhite from '../../assets/brand/mindOS-horizontal-white.png';
import stackedDark from '../../assets/brand/mindOS-stacked-dark.png';
import stackedMonoSage from '../../assets/brand/mindOS-stacked-mono-sage.png';
import stackedSage from '../../assets/brand/mindOS-stacked-sage.png';
import stackedWhite from '../../assets/brand/mindOS-stacked-white.png';
import symbolDark from '../../assets/brand/mindOS-symbol-dark.svg';
import symbolMonoSage from '../../assets/brand/mindOS-symbol-mono-sage.png';
import symbolSage from '../../assets/brand/mindOS-symbol-sage.svg';
import symbolWhite from '../../assets/brand/mindOS-symbol-white.svg';
import wordmarkDark from '../../assets/brand/mindOS-wordmark-dark.png';
import wordmarkMonoSage from '../../assets/brand/mindOS-wordmark-mono-sage.png';
import wordmarkSage from '../../assets/brand/mindOS-wordmark-sage.png';
import wordmarkWhite from '../../assets/brand/mindOS-wordmark-white.png';

export type LogoVariant = 'horizontal' | 'stacked' | 'symbol' | 'wordmark';
export type LogoTone = 'sage' | 'dark' | 'white' | 'mono-sage';
export type LogoSize = 'sm' | 'md' | 'lg';

interface MindOSLogoProps {
  variant?: LogoVariant;
  tone?: LogoTone;
  size?: LogoSize;
  className?: string;
  decorative?: boolean;
}

const LOGO_ASSETS: Record<LogoVariant, Record<LogoTone, string>> = {
  horizontal: {
    sage: horizontalSage,
    dark: horizontalDark,
    white: horizontalWhite,
    'mono-sage': horizontalMonoSage,
  },
  stacked: {
    sage: stackedSage,
    dark: stackedDark,
    white: stackedWhite,
    'mono-sage': stackedMonoSage,
  },
  symbol: {
    sage: symbolSage,
    dark: symbolDark,
    white: symbolWhite,
    'mono-sage': symbolMonoSage,
  },
  wordmark: {
    sage: wordmarkSage,
    dark: wordmarkDark,
    white: wordmarkWhite,
    'mono-sage': wordmarkMonoSage,
  },
};

const HORIZONTAL_FRAMES: Record<
  LogoSize,
  { box: string; img: string }
> = {
  sm: {
    box: 'h-[26px] w-[138px]',
    img: 'h-[54px] w-auto -left-[10px] -top-[15px]',
  },
  md: {
    box: 'h-[30px] w-[163px]',
    img: 'h-[64px] w-auto -left-[12px] -top-[18px]',
  },
  lg: {
    box: 'h-[35px] w-[194px]',
    img: 'h-[76px] w-auto -left-[14px] -top-[22px]',
  },
};

const STACKED_FRAMES: Record<LogoSize, { box: string; img: string }> = {
  sm: {
    box: 'h-[64px] w-[68px]',
    img: 'h-[86px] w-[86px] -left-[9px] -top-[19px]',
  },
  md: {
    box: 'h-[84px] w-[88px]',
    img: 'h-[112px] w-[112px] -left-[12px] -top-[24px]',
  },
  lg: {
    box: 'h-[104px] w-[108px]',
    img: 'h-[138px] w-[138px] -left-[15px] -top-[30px]',
  },
};

const WORDMARK_FRAMES: Record<LogoSize, { box: string; img: string }> = {
  sm: {
    box: 'h-[20px] w-[90px]',
    img: 'h-[40px] w-auto -left-[23px] -top-[10px]',
  },
  md: {
    box: 'h-[24px] w-[110px]',
    img: 'h-[48px] w-auto -left-[28px] -top-[12px]',
  },
  lg: {
    box: 'h-[28px] w-[130px]',
    img: 'h-[56px] w-auto -left-[33px] -top-[14px]',
  },
};

const SYMBOL_SIZES: Record<LogoSize, string> = {
  sm: 'h-6 w-6',
  md: 'h-7 w-7',
  lg: 'h-9 w-9',
};

export const MindOSLogo: React.FC<MindOSLogoProps> = ({
  variant = 'horizontal',
  tone = 'sage',
  size = 'md',
  className = '',
  decorative = false,
}) => {
  const src = LOGO_ASSETS[variant][tone];
  const alt = decorative ? '' : 'mindOS';

  if (variant === 'symbol') {
    return (
      <img
        src={src}
        alt={alt}
        aria-hidden={decorative || undefined}
        decoding="async"
        className={`block shrink-0 select-none object-contain ${SYMBOL_SIZES[size]} ${className}`}
      />
    );
  }

  const frame =
    variant === 'horizontal'
      ? HORIZONTAL_FRAMES[size]
      : variant === 'stacked'
        ? STACKED_FRAMES[size]
        : WORDMARK_FRAMES[size];

  return (
    <span
      className={`relative inline-block shrink-0 overflow-hidden select-none align-middle ${frame.box} ${className}`}
    >
      <img
        src={src}
        alt={alt}
        aria-hidden={decorative || undefined}
        decoding="async"
        className={`absolute max-w-none ${frame.img}`}
      />
    </span>
  );
};
