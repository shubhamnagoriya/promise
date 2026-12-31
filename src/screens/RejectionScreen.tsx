import { useState } from 'react';
import { motion } from 'framer-motion';
import { RotateCcw, FolderX, Award } from 'lucide-react';
import { CONTENT } from '../data/content';
import type { SoundKey } from '../data/assets';
import { ActionButton } from '../components/ActionButton';
import { GifPlaceholder } from '../components/GifPlaceholder';
import { OfficialStamp } from '../components/OfficialStamp';
import { StickyNote } from '../components/StickyNote';

interface RejectionScreenProps {
  rejectionCount: number;
  onReconsider: () => void;
  onCloseCase: () => void;
  playSound: (key: SoundKey, options?: { fromUserGesture?: boolean }) => void;
}

const DODGE_OFFSETS = [
  { x: 130, y: -110 },
  { x: -30, y: -155 },
  { x: 180, y: -45 },
  { x: 20, y: -95 },
  { x: 95, y: -170 },
];

export function RejectionScreen({
  rejectionCount,
  onReconsider,
  playSound,
}: RejectionScreenProps) {
  const [dodgeIndex, setDodgeIndex] = useState<number>(-1);

  const messages = CONTENT.rejection.messages;
  const safeIndex = Math.max(0, rejectionCount - 1) % messages.length;
  const currentMessage = messages[safeIndex];

  const triggerMagnetDodge = () => {
    playSound('alert', { fromUserGesture: true });
    setDodgeIndex((prev) => (prev + 1) % DODGE_OFFSETS.length);
  };

  const activeOffset =
    dodgeIndex >= 0 ? DODGE_OFFSETS[dodgeIndex] : { x: 0, y: 0 };

  return (
    <div className="relative rounded-xl border-2 border-[#141413] bg-[#FAF6EE] p-5 sm:p-8 shadow-dossier-lg">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-[#141413] pb-4">
        <div className="flex items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg border-2 border-[#141413] bg-[#FDE047] text-[#141413]">
            <Award className="h-5 w-5" />
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-widest text-[#4A0E17]">
              Attempt #{Math.max(1, rejectionCount)}
            </p>
            <h1 className="font-[var(--font-display)] text-2xl sm:text-3xl font-black text-[#141413]">
              {CONTENT.rejection.heading}
            </h1>
          </div>
        </div>

        <OfficialStamp text={CONTENT.rejection.stamp} color="burgundy" rotate={6} />
      </div>

      <div className="mt-5 grid gap-5 md:grid-cols-[1.15fr_0.85fr] md:items-center">
        <div className="space-y-4">
          <div className="rounded-lg border-2 border-dashed border-[#4A0E17] bg-[#FFFDF8] p-5">
            <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#C81E32]">
              Official Rejection Response
            </p>
            <p className="mt-2 font-[var(--font-display)] text-xl sm:text-2xl font-extrabold leading-snug text-[#141413]">
              {currentMessage}
            </p>
          </div>

          <StickyNote text={CONTENT.rejection.stickyNote} rotate={-2} />
        </div>

        <GifPlaceholder assetKey="rejection" />
      </div>

      <div className="mt-6 flex flex-col gap-3 border-t-2 border-dashed border-[#141413]/20 pt-5 sm:flex-row sm:justify-between">
        <motion.div
          animate={{ x: activeOffset.x, y: activeOffset.y }}
          transition={{ type: 'spring', stiffness: 420, damping: 24 }}
          onMouseEnter={triggerMagnetDodge}
          onPointerDown={(e) => {
            e.preventDefault();
            triggerMagnetDodge();
          }}
          className="relative z-20 w-full sm:w-auto"
        >
          <ActionButton
            onClick={triggerMagnetDodge}
            playSound={playSound}
            soundKey="alert"
            variant="secondary"
            icon={<FolderX className="h-4 w-4" />}
            ariaLabel="Close the case for now (unavailable)"
            className="w-full sm:w-auto"
          >
            {CONTENT.rejection.closeButton}
          </ActionButton>
        </motion.div>

        <ActionButton
          onClick={onReconsider}
          playSound={playSound}
          soundKey="click"
          variant="primary"
          icon={<RotateCcw className="h-4 w-4" />}
          className="w-full sm:w-auto"
        >
          {CONTENT.rejection.reconsiderButton}
        </ActionButton>
      </div>
    </div>
  );
}
