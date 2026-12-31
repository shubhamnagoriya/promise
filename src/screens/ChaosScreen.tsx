import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { AlertOctagon, ArrowRight, Flame, Siren } from 'lucide-react';
import type { ChaosLevelContent } from '../data/content';
import type { SoundKey } from '../data/assets';
import { ActionButton } from '../components/ActionButton';
import { GifPlaceholder } from '../components/GifPlaceholder';
import { OfficialStamp } from '../components/OfficialStamp';
import { StickyNote } from '../components/StickyNote';

interface ChaosScreenProps {
  levelData: ChaosLevelContent;
  visitedLevels: number[];
  onNext: () => void;
  playSound: (key: SoundKey) => void;
}

export function ChaosScreen({
  levelData,
  visitedLevels,
  onNext,
  playSound,
}: ChaosScreenProps) {
  const { level, chaosIntensity } = levelData;

  useEffect(() => {
    playSound(levelData.soundKey);
  }, [levelData.soundKey, playSound]);

  const cardTilt =
    chaosIntensity === 1
      ? 0
      : chaosIntensity === 2
        ? -0.6
        : chaosIntensity === 3
          ? 0.9
          : chaosIntensity === 4
            ? -1.4
            : 1.8;

  const isCritical = chaosIntensity >= 4;

  return (
    <motion.div
      key={`chaos-card-${level}`}
      animate={
        chaosIntensity === 5
          ? {
              x: [0, -6, 6, -4, 4, -2, 2, 0],
              y: [0, 2, -2, 1, -1, 0],
              rotate: [0, -1.2, 1.2, -0.6, 0.6, cardTilt],
            }
          : { rotate: cardTilt }
      }
      transition={{ duration: chaosIntensity === 5 ? 0.5 : 0.3 }}
      className={`relative overflow-hidden rounded-xl border-2 border-[#141413] p-5 sm:p-8 shadow-dossier-lg ${
        chaosIntensity === 5
          ? 'bg-[#FFF0F0]'
          : chaosIntensity >= 3
            ? 'bg-[#FFFDF5]'
            : 'bg-[#FAF6EE]'
      }`}
    >
      {/* Escalating hazard bar for levels 3-5 */}
      {chaosIntensity >= 3 && (
        <div
          aria-hidden="true"
          className="bg-hazard-stripes -mx-5 -mt-5 mb-5 h-3 border-b-2 border-[#141413] sm:-mx-8 sm:-mt-8"
        />
      )}

      {/* Chaos Level Progress Tracker (5 levels) */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-1.5" aria-label={`Chaos level ${level} of 5`}>
          {[1, 2, 3, 4, 5].map((num) => {
            const isCurrent = num === level;
            const isDone = visitedLevels.includes(num);
            return (
              <span
                key={num}
                className={`inline-flex h-7 w-7 items-center justify-center rounded-md border-2 border-[#141413] font-mono text-xs font-bold transition-transform ${
                  isCurrent
                    ? 'scale-110 bg-[#C81E32] text-[#FAF6EE]'
                    : isDone
                      ? 'bg-[#FDE047] text-[#141413]'
                      : 'bg-[#EFE8D8] text-[#141413]/45'
                }`}
              >
                {num}
              </span>
            );
          })}
          <span className="ml-2 font-mono text-[11px] font-bold uppercase tracking-wider text-[#4A0E17]">
            Chaos Level {level}/5
          </span>
        </div>

        <OfficialStamp
          text={levelData.stampText}
          color={isCritical ? 'cherry' : 'burgundy'}
          rotate={level % 2 === 0 ? -5 : 5}
        />
      </div>

      {/* Header */}
      <div className="flex items-start gap-3">
        <motion.div
          animate={
            isCritical
              ? { scale: [1, 1.15, 1], rotate: [0, -8, 8, 0] }
              : { scale: [1, 1.04, 1] }
          }
          transition={{ duration: isCritical ? 0.8 : 2, repeat: Infinity }}
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border-2 border-[#141413] ${
            isCritical
              ? 'bg-[#C81E32] text-[#FAF6EE]'
              : 'bg-[#FDE047] text-[#141413]'
          }`}
        >
          {chaosIntensity === 5 ? (
            <Flame className="h-6 w-6" />
          ) : chaosIntensity >= 3 ? (
            <Siren className="h-5 w-5" />
          ) : (
            <AlertOctagon className="h-5 w-5" />
          )}
        </motion.div>

        <div>
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#C81E32]">
            {levelData.code}
          </p>
          <h1 className="font-[var(--font-display)] text-2xl sm:text-3xl font-black text-[#141413]">
            Level {level}: {levelData.title}
          </h1>
        </div>
      </div>

      {/* Body + GIF Placeholder */}
      <div className="mt-5 grid gap-5 md:grid-cols-[1.15fr_0.85fr] md:items-center">
        <div className="space-y-3">
          {levelData.paragraphs.map((paragraph, idx) => {
            const isCriticalBanner =
              level === 5 && idx === 0;
            return isCriticalBanner ? (
              <motion.p
                key={paragraph}
                animate={{ opacity: [1, 0.75, 1] }}
                transition={{ duration: 1.4, repeat: Infinity }}
                className="inline-block rounded border-2 border-[#141413] bg-[#C81E32] px-3 py-1 font-mono text-xs sm:text-sm font-black uppercase tracking-widest text-[#FAF6EE]"
              >
                {paragraph}
              </motion.p>
            ) : (
              <p
                key={paragraph}
                className="text-sm sm:text-base leading-relaxed text-[#141413]"
              >
                {paragraph}
              </p>
            );
          })}

          <div className="pt-2">
            <StickyNote
              text={levelData.stickyNote}
              rotate={level % 2 === 0 ? 3 : -3}
            />
          </div>
        </div>

        <GifPlaceholder
          assetKey={levelData.gifKey}
          chaosLevel={chaosIntensity}
        />
      </div>

      {/* Action */}
      <div className="mt-6 flex justify-end border-t-2 border-dashed border-[#141413]/20 pt-5">
        <ActionButton
          onClick={onNext}
          playSound={playSound}
          soundKey={level === 5 ? 'stamp' : 'click'}
          variant={level === 5 ? 'primary' : level >= 3 ? 'warning' : 'primary'}
          icon={<ArrowRight className="h-4 w-4" />}
        >
          {levelData.buttonLabel}
        </ActionButton>
      </div>
    </motion.div>
  );
}
