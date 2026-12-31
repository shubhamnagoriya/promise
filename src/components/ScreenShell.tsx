import React from 'react';
import { motion } from 'framer-motion';
import { Volume2, VolumeX } from 'lucide-react';
import { APP_CONFIG } from '../data/config';
import { MinistrySeal } from './MinistrySeal';
import { SystemToast } from './SystemToast';

interface ScreenShellProps {
  children: React.ReactNode;
  isMuted: boolean;
  onToggleMute: () => void;
  badgeText?: string;
  chaosIntensity?: number;
  toastMessage?: string | null;
}

export function ScreenShell({
  children,
  isMuted,
  onToggleMute,
  badgeText = `${APP_CONFIG.organizationName} • ${APP_CONFIG.caseId}`,
  chaosIntensity = 0,
  toastMessage = null,
}: ScreenShellProps) {
  const isHighChaos = chaosIntensity >= 4;

  return (
    <div
      className={`relative min-h-dvh w-full overflow-x-hidden flex flex-col justify-between px-4 py-4 sm:px-6 sm:py-6 transition-colors duration-300 ${
        isHighChaos ? 'bg-[#FFF5F5]' : 'bg-dossier-grid'
      }`}
    >
      {/* Subtle floating scrapbook stickers (desktop/tablet) */}
      <motion.div
        aria-hidden="true"
        animate={{ y: [0, -6, 0], rotate: [-8, -5, -8] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none hidden lg:block fixed left-6 bottom-12 z-0 rounded-md border-2 border-[#141413] bg-[#FDE047] px-3 py-1 font-mono text-[11px] font-black text-[#141413] shadow-dossier opacity-80"
      >
        VISITS: 0
      </motion.div>

      <motion.div
        aria-hidden="true"
        animate={{ y: [0, 6, 0], rotate: [7, 10, 7] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none hidden lg:block fixed right-7 top-20 z-0 rounded-full border-2 border-dashed border-[#C81E32] bg-[#FAF6EE] px-3 py-1 font-mono text-[11px] font-bold text-[#C81E32] opacity-75"
      >
        PAKKA?
      </motion.div>

      <SystemToast message={toastMessage} />

      {/* Top minimal dossier status strip (not a navbar) */}
      <header className="relative z-10 mx-auto flex w-full max-w-3xl items-center justify-between gap-3">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#141413]/30 bg-[#FAF6EE]/95 pr-3 pl-1 py-1 font-mono text-[11px] font-medium text-[#4A0E17] backdrop-blur-xs shadow-xs">
          <MinistrySeal size={28} />
          <span className="truncate">{badgeText}</span>
        </div>

        <button
          type="button"
          onClick={onToggleMute}
          aria-label={isMuted ? 'Unmute sound effects' : 'Mute sound effects'}
          title={isMuted ? 'Unmute sound effects' : 'Mute sound effects'}
          className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#141413]/30 bg-[#FAF6EE]/95 px-3 text-[#141413] transition hover:bg-[#EFE8D8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C81E32] cursor-pointer font-mono text-[11px] font-semibold"
        >
          {isMuted ? (
            <>
              <VolumeX className="h-4 w-4 text-[#C81E32]" />
              <span className="hidden sm:inline">Muted</span>
            </>
          ) : (
            <>
              <Volume2 className="h-4 w-4 text-[#4A0E17]" />
              <span className="hidden sm:inline">Sound On</span>
            </>
          )}
        </button>
      </header>

      {/* Main viewport-centered stage */}
      <main className="relative z-10 mx-auto my-auto flex w-full max-w-3xl flex-1 items-center justify-center py-4">
        <motion.div
          initial={{ opacity: 0, y: 18, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -16, scale: 0.98 }}
          transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          className="w-full"
        >
          {children}
        </motion.div>
      </main>

      {/* Subtle archival watermark */}
      <div className="relative z-10 mx-auto flex w-full max-w-3xl items-center justify-between font-mono text-[10px] uppercase tracking-widest text-[#141413]/40">
        <span>DOC // {APP_CONFIG.year}</span>
        <span>RESTRICTED INSIDE JOKE</span>
      </div>
    </div>
  );
}
