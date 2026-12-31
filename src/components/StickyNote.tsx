import { motion } from 'framer-motion';

interface StickyNoteProps {
  text: string;
  rotate?: number;
  className?: string;
}

export function StickyNote({ text, rotate = 2, className = '' }: StickyNoteProps) {
  return (
    <motion.aside
      initial={{ opacity: 0, y: 8, rotate: rotate + 3 }}
      animate={{ opacity: 1, y: 0, rotate }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className={`relative inline-block max-w-[220px] rounded-xs border border-[#141413]/40 bg-[#FEF08A] px-3.5 py-2.5 text-[#141413] shadow-[3px_3px_0px_rgba(20,20,19,0.85)] ${className}`}
    >
      <span
        aria-hidden="true"
        className="tape-strip absolute -top-2.5 left-1/2 h-4 w-12 -translate-x-1/2 -rotate-2"
      />
      <p className="font-[var(--font-hand)] text-lg leading-tight font-bold">
        {text}
      </p>
    </motion.aside>
  );
}
