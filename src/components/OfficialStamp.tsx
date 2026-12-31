import { motion } from 'framer-motion';

interface OfficialStampProps {
  text: string;
  color?: 'cherry' | 'burgundy' | 'ink';
  rotate?: number;
  className?: string;
}

const COLOR_MAP = {
  cherry: 'border-[#C81E32] text-[#C81E32]',
  burgundy: 'border-[#4A0E17] text-[#4A0E17]',
  ink: 'border-[#141413] text-[#141413]',
};

export function OfficialStamp({
  text,
  color = 'cherry',
  rotate = -6,
  className = '',
}: OfficialStampProps) {
  return (
    <motion.div
      initial={{ scale: 1.4, opacity: 0, rotate: rotate - 8 }}
      animate={{ scale: 1, opacity: 0.9, rotate }}
      transition={{ type: 'spring', stiffness: 320, damping: 18 }}
      className={`inline-block select-none rounded-sm border-2 border-dashed px-3 py-1 font-mono text-[10px] sm:text-xs font-bold uppercase tracking-[0.18em] ${COLOR_MAP[color]} ${className}`}
      style={{
        boxShadow: 'inset 0 0 0 1px currentColor',
      }}
    >
      {text}
    </motion.div>
  );
}
