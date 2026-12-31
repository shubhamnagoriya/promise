import React from 'react';
import { motion } from 'framer-motion';
import type { SoundKey } from '../data/assets';

interface ActionButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'warning' | 'burgundy';
  icon?: React.ReactNode;
  disabled?: boolean;
  className?: string;
  soundKey?: SoundKey;
  playSound?: (key: SoundKey, options?: { fromUserGesture?: boolean }) => void;
  href?: string;
  ariaLabel?: string;
}

const VARIANT_CLASSES: Record<NonNullable<ActionButtonProps['variant']>, string> = {
  primary:
    'bg-[#C81E32] text-[#FAF6EE] border-[#141413] hover:bg-[#b0182a] shadow-dossier',
  secondary:
    'bg-[#FAF6EE] text-[#141413] border-[#141413] hover:bg-[#EFE8D8] shadow-dossier',
  warning:
    'bg-[#FDE047] text-[#141413] border-[#141413] hover:bg-[#facc15] shadow-dossier',
  burgundy:
    'bg-[#4A0E17] text-[#FAF6EE] border-[#141413] hover:bg-[#380910] shadow-dossier',
};

export function ActionButton({
  children,
  onClick,
  variant = 'primary',
  icon,
  disabled = false,
  className = '',
  soundKey = 'click',
  playSound,
  href,
  ariaLabel,
}: ActionButtonProps) {
  const handleClick = () => {
    if (disabled) return;
    playSound?.(soundKey, { fromUserGesture: true });
    onClick?.();
  };

  const sharedClass = `group inline-flex min-h-[44px] items-center justify-center gap-2.5 rounded-lg border-2 px-5 py-2.5 text-sm sm:text-base font-bold tracking-tight transition-colors focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-[#C81E32] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF6EE] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer ${VARIANT_CLASSES[variant]} ${className}`;

  if (href) {
    return (
      <motion.a
        href={href}
        onClick={() => playSound?.(soundKey, { fromUserGesture: true })}
        whileHover={{ y: -2, x: -1 }}
        whileTap={{ y: 2, x: 2, scale: 0.98 }}
        aria-label={ariaLabel}
        className={sharedClass}
      >
        {icon && <span className="shrink-0">{icon}</span>}
        <span>{children}</span>
      </motion.a>
    );
  }

  return (
    <motion.button
      type="button"
      onClick={handleClick}
      disabled={disabled}
      whileHover={disabled ? undefined : { y: -2, x: -1 }}
      whileTap={disabled ? undefined : { y: 2, x: 2, scale: 0.98 }}
      aria-label={ariaLabel}
      className={sharedClass}
    >
      {icon && <span className="shrink-0">{icon}</span>}
      <span>{children}</span>
    </motion.button>
  );
}
