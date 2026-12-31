import { AnimatePresence, motion } from 'framer-motion';
import { BellRing } from 'lucide-react';

interface SystemToastProps {
  message: string | null;
}

export function SystemToast({ message }: SystemToastProps) {
  return (
    <AnimatePresence>
      {message && (
        <motion.div
          key={message}
          initial={{ opacity: 0, y: -14, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -10, scale: 0.95 }}
          transition={{ duration: 0.25 }}
          role="status"
          aria-live="polite"
          className="pointer-events-none fixed top-14 left-1/2 z-40 -translate-x-1/2"
        >
          <div className="inline-flex items-center gap-2 rounded-full border-2 border-[#141413] bg-[#FDE047] px-3.5 py-1.5 font-mono text-[11px] font-bold text-[#141413] shadow-dossier">
            <BellRing className="h-3.5 w-3.5 text-[#C81E32]" />
            <span>{message}</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
