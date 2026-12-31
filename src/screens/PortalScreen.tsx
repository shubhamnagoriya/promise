import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, CheckCircle2, Loader2, Terminal, AlertTriangle } from 'lucide-react';
import { CONTENT } from '../data/content';
import type { SoundKey } from '../data/assets';
import { ActionButton } from '../components/ActionButton';
import { GifPlaceholder } from '../components/GifPlaceholder';
import { OfficialStamp } from '../components/OfficialStamp';
import { StickyNote } from '../components/StickyNote';

interface PortalScreenProps {
  onNext: () => void;
  playSound: (key: SoundKey, options?: { fromUserGesture?: boolean }) => void;
}

export function PortalScreen({ onNext, playSound }: PortalScreenProps) {
  const [visibleLines, setVisibleLines] = useState<number>(1);
  const [isReady, setIsReady] = useState<boolean>(false);

  const lines = CONTENT.portal.loadingSequence;

  useEffect(() => {
    if (visibleLines < lines.length) {
      const timer = window.setTimeout(() => {
        setVisibleLines((prev) => prev + 1);
        playSound(visibleLines === 3 ? 'alert' : 'boot');
      }, 650);
      return () => window.clearTimeout(timer);
    }

    const readyTimer = window.setTimeout(() => {
      setIsReady(true);
      playSound('stamp');
    }, 550);
    return () => window.clearTimeout(readyTimer);
  }, [visibleLines, lines.length, playSound]);

  return (
    <div className="relative rounded-xl border-2 border-[#141413] bg-[#FAF6EE] p-5 sm:p-8 shadow-dossier-lg">
      {/* Top folder tab */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b-2 border-dashed border-[#141413]/25 pb-4">
        <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-[#4A0E17]">
          <Terminal className="h-4 w-4 text-[#C81E32]" />
          <span>MINISTRY PORTAL // v2027.1</span>
        </div>
        {isReady && <OfficialStamp text={CONTENT.portal.stamp} rotate={-4} />}
      </div>

      {/* Sequential loading terminal */}
      <div className="rounded-lg border-2 border-[#141413] bg-[#141413] p-4 font-mono text-xs sm:text-sm text-[#FAF6EE]">
        <div className="mb-2 flex items-center gap-1.5 text-[10px] uppercase tracking-widest text-[#FAF6EE]/50">
          <span className="h-2 w-2 rounded-full bg-[#C81E32]" />
          <span className="h-2 w-2 rounded-full bg-[#FDE047]" />
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
          <span className="ml-2">system_boot.log</span>
        </div>

        <ul className="space-y-2">
          {lines.slice(0, visibleLines).map((line, index) => {
            const isWarning = line.startsWith('Warning:');
            const isLast = index === lines.length - 1;
            const isCurrentlyLoading = !isReady && index === visibleLines - 1 && !isLast;

            return (
              <motion.li
                key={line}
                initial={{ opacity: 0, x: -6 }}
                animate={{ opacity: 1, x: 0 }}
                className={`flex items-start gap-2.5 ${
                  isWarning
                    ? 'text-[#FDE047]'
                    : isLast
                      ? 'text-emerald-300 font-bold'
                      : 'text-[#FAF6EE]/90'
                }`}
              >
                {isCurrentlyLoading ? (
                  <Loader2 className="mt-0.5 h-3.5 w-3.5 shrink-0 animate-spin text-[#FDE047]" />
                ) : isWarning ? (
                  <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#FDE047]" />
                ) : (
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                )}
                <span>{line}</span>
              </motion.li>
            );
          })}
        </ul>
      </div>

      {/* Invitation reveal */}
      <AnimatePresence>
        {isReady && (
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            className="mt-6 space-y-5"
          >
            <div className="grid gap-5 md:grid-cols-[1.2fr_0.8fr] md:items-center">
              <div className="relative rounded-lg border-2 border-[#141413] bg-[#FFFDF8] p-5 sm:p-6">
                <p className="font-mono text-xs sm:text-sm font-bold uppercase tracking-wider text-[#C81E32]">
                  {CONTENT.portal.salutation}
                </p>

                <h1 className="mt-2 font-[var(--font-display)] text-2xl sm:text-3xl font-extrabold leading-tight text-[#141413]">
                  {CONTENT.portal.headline}
                </h1>

                <p className="mt-3 text-base sm:text-lg font-medium text-[#4A0E17]">
                  {CONTENT.portal.welcome}
                </p>

                <div className="mt-4 sm:mt-5">
                  <StickyNote text={CONTENT.portal.stickyNote} rotate={2} />
                </div>
              </div>

              <GifPlaceholder assetKey="entrance" />
            </div>

            <div className="flex justify-end pt-1">
              <ActionButton
                onClick={onNext}
                playSound={playSound}
                soundKey="click"
                icon={<ArrowRight className="h-4 w-4" />}
              >
                {CONTENT.portal.buttonLabel}
              </ActionButton>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
