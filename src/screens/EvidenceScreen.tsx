import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, FileWarning, Quote } from 'lucide-react';
import { CONTENT } from '../data/content';
import type { SoundKey } from '../data/assets';
import { ActionButton } from '../components/ActionButton';
import { GifPlaceholder } from '../components/GifPlaceholder';
import { OfficialStamp } from '../components/OfficialStamp';

interface EvidenceScreenProps {
  onNext: () => void;
  playSound: (key: SoundKey) => void;
}

export function EvidenceScreen({ onNext, playSound }: EvidenceScreenProps) {
  const exhibits = CONTENT.evidence.exhibits;
  const [revealedCount, setRevealedCount] = useState<number>(1);

  useEffect(() => {
    playSound('evidence');
  }, [playSound]);

  useEffect(() => {
    if (revealedCount < exhibits.length) {
      const timer = window.setTimeout(() => {
        setRevealedCount((prev) => prev + 1);
      }, 600);
      return () => window.clearTimeout(timer);
    }
  }, [revealedCount, exhibits.length]);

  const allRevealed = revealedCount >= exhibits.length;

  return (
    <div className="relative rounded-xl border-2 border-[#141413] bg-[#FAF6EE] p-5 sm:p-8 shadow-dossier-lg">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-[#141413] pb-4">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg border-2 border-[#141413] bg-[#C81E32] text-[#FAF6EE]">
            <FileWarning className="h-5 w-5" />
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-widest text-[#4A0E17]">
              Ministry Archive
            </p>
            <h1 className="font-[var(--font-display)] text-xl sm:text-2xl font-extrabold text-[#141413]">
              {CONTENT.evidence.departmentTitle}
            </h1>
          </div>
        </div>
        <OfficialStamp text={CONTENT.evidence.stamp} rotate={-5} />
      </div>

      {/* Sequential Exhibit Cards */}
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        {exhibits.map((exhibit, idx) => {
          const isVisible = idx < revealedCount;
          return (
            <motion.article
              key={exhibit.id}
              initial={{ opacity: 0, y: 14, rotate: idx % 2 === 0 ? -1 : 1 }}
              animate={
                isVisible
                  ? { opacity: 1, y: 0, rotate: idx % 2 === 0 ? -0.6 : 0.6 }
                  : { opacity: 0.15, y: 10 }
              }
              transition={{ duration: 0.35, ease: 'easeOut' }}
              className="relative rounded-lg border-2 border-[#141413] bg-[#FFFDF8] p-4 shadow-dossier"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="rounded bg-[#141413] px-2 py-0.5 font-mono text-[11px] font-bold text-[#FDE047]">
                  {exhibit.id}
                </span>
                <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#C81E32]">
                  {exhibit.tag}
                </span>
              </div>

              <div className="mt-2.5 flex items-start gap-2">
                <Quote className="mt-1 h-4 w-4 shrink-0 text-[#4A0E17]/50" />
                <p className="font-[var(--font-display)] text-base sm:text-lg font-bold text-[#141413]">
                  {exhibit.quote}
                </p>
              </div>

              <p className="mt-2 font-mono text-[11px] text-[#141413]/70">
                {exhibit.note}
              </p>
            </motion.article>
          );
        })}
      </div>

      {/* Final Observation + Evidence Reaction GIF */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={allRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
        transition={{ duration: 0.35 }}
        className="mt-5 grid gap-4 md:grid-cols-[1.2fr_0.8fr] md:items-center"
      >
        <div className="rounded-lg border-2 border-dashed border-[#4A0E17] bg-[#FDE047]/35 p-4 sm:p-5">
          <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#4A0E17]">
            {CONTENT.evidence.finalObservationLabel}
          </p>
          <p className="mt-1.5 whitespace-pre-line font-[var(--font-display)] text-lg sm:text-xl font-extrabold leading-snug text-[#141413]">
            {CONTENT.evidence.finalObservation}
          </p>
        </div>

        <GifPlaceholder assetKey="evidence" />
      </motion.div>

      <div className="mt-5 flex justify-end">
        <ActionButton
          onClick={onNext}
          playSound={playSound}
          soundKey="alert"
          disabled={!allRevealed}
          icon={<ArrowRight className="h-4 w-4" />}
        >
          {CONTENT.evidence.buttonLabel}
        </ActionButton>
      </div>
    </div>
  );
}
