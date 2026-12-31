import { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { motion } from 'framer-motion';
import { PartyPopper, Sparkles } from 'lucide-react';
import { CONTENT } from '../data/content';
import type { SoundKey } from '../data/assets';
import { ActionButton } from '../components/ActionButton';
import { GifPlaceholder } from '../components/GifPlaceholder';
import { StickyNote } from '../components/StickyNote';

interface NewYearScreenProps {
  onNext: () => void;
  playSound: (key: SoundKey) => void;
}

export function NewYearScreen({ onNext, playSound }: NewYearScreenProps) {
  useEffect(() => {
    playSound('celebrate');

    const colors = ['#C81E32', '#FDE047', '#4A0E17', '#141413', '#FAF6EE'];

    // Initial celebratory burst
    confetti({
      particleCount: 70,
      spread: 75,
      origin: { y: 0.6 },
      colors,
    });

    // Fireworks side bursts
    const t1 = window.setTimeout(() => {
      confetti({
        particleCount: 45,
        angle: 60,
        spread: 55,
        origin: { x: 0.1, y: 0.65 },
        colors,
      });
      confetti({
        particleCount: 45,
        angle: 120,
        spread: 55,
        origin: { x: 0.9, y: 0.65 },
        colors,
      });
    }, 450);

    return () => window.clearTimeout(t1);
  }, [playSound]);

  return (
    <div className="relative rounded-xl border-2 border-[#141413] bg-[#FAF6EE] p-5 sm:p-8 shadow-dossier-lg">
      {/* Decorative firework sparkles */}
      <motion.div
        animate={{ rotate: [0, 8, -8, 0], scale: [1, 1.08, 1] }}
        transition={{ duration: 3, repeat: Infinity }}
        className="mb-3 inline-flex items-center gap-2 rounded-full border-2 border-[#141413] bg-[#FDE047] px-3 py-1 font-mono text-xs font-bold uppercase tracking-wider text-[#141413]"
      >
        <Sparkles className="h-3.5 w-3.5 text-[#C81E32]" />
        <span>OFFICIAL NEW YEAR DISPATCH</span>
      </motion.div>

      <div className="grid gap-6 md:grid-cols-[1.25fr_0.95fr] md:items-center">
        <div>
          <motion.div
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 220, damping: 16 }}
            className="font-[var(--font-display)] text-6xl sm:text-7xl font-black tracking-tighter text-[#C81E32] leading-none"
          >
            {CONTENT.newYear.yearDisplay}
          </motion.div>

          <h1 className="mt-2 font-[var(--font-display)] text-2xl sm:text-3xl font-extrabold text-[#141413]">
            {CONTENT.newYear.heading}
          </h1>

          <div className="mt-4 space-y-3 text-sm sm:text-base leading-relaxed text-[#141413]/90">
            <p className="font-bold text-[#4A0E17]">{CONTENT.newYear.salutation}</p>
            {CONTENT.newYear.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <p className="whitespace-pre-line pt-1 font-mono text-xs sm:text-sm font-bold text-[#4A0E17]">
              {CONTENT.newYear.signOff}
            </p>
          </div>
        </div>

        <div className="relative space-y-4">
          <GifPlaceholder assetKey="newYear" />
          <div className="flex justify-end">
            <StickyNote text={CONTENT.newYear.stickyNote} rotate={-2} />
          </div>
        </div>
      </div>

      <div className="mt-6 flex justify-end border-t-2 border-dashed border-[#141413]/20 pt-5">
        <ActionButton
          onClick={onNext}
          playSound={playSound}
          soundKey="click"
          icon={<PartyPopper className="h-4 w-4" />}
        >
          {CONTENT.newYear.buttonLabel}
        </ActionButton>
      </div>
    </div>
  );
}
