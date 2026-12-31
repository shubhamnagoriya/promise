import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Gavel, Clock } from 'lucide-react';
import { CONTENT } from '../data/content';
import type { SoundKey } from '../data/assets';
import { ActionButton } from '../components/ActionButton';
import { GifPlaceholder } from '../components/GifPlaceholder';
import { OfficialStamp } from '../components/OfficialStamp';
import { StickyNote } from '../components/StickyNote';

interface VerdictScreenProps {
  onAccept: () => void;
  onReject: () => void;
  playSound: (key: SoundKey, options?: { fromUserGesture?: boolean }) => void;
}

const DODGE_OFFSETS = [
  { x: -130, y: -110 },
  { x: 40, y: -150 },
  { x: -180, y: -40 },
  { x: 10, y: -90 },
  { x: -90, y: -170 },
];

export function VerdictScreen({
  onAccept,
  onReject,
  playSound,
}: VerdictScreenProps) {
  const [rejectionStage, setRejectionStage] = useState<number>(0);
  const [dodgeIndex, setDodgeIndex] = useState<number>(-1);

  const stages = CONTENT.verdict.rejectionStages;
  const maxStage = stages.length - 1;
  const currentStage = stages[rejectionStage];
  const isApprovalUnlocked = rejectionStage >= maxStage;

  useEffect(() => {
    playSound('stamp');
  }, [playSound]);

  const handleRejectClick = () => {
    if (rejectionStage < maxStage) {
      setRejectionStage((prev) => prev + 1);
      return;
    }
    onReject();
  };

  const triggerMagnetDodge = () => {
    if (isApprovalUnlocked) return;
    playSound('alert', { fromUserGesture: true });
    setDodgeIndex((prev) => (prev + 1) % DODGE_OFFSETS.length);
  };

  const handleAcceptClick = () => {
    if (!isApprovalUnlocked) {
      triggerMagnetDodge();
      return;
    }
    onAccept();
  };

  const activeOffset =
    !isApprovalUnlocked && dodgeIndex >= 0
      ? DODGE_OFFSETS[dodgeIndex]
      : { x: 0, y: 0 };

  return (
    <div className="relative rounded-xl border-2 border-[#141413] bg-[#FAF6EE] p-5 sm:p-8 shadow-dossier-lg">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-[#141413] pb-4">
        <div className="flex items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg border-2 border-[#141413] bg-[#4A0E17] text-[#FDE047]">
            <Gavel className="h-5 w-5" />
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-widest text-[#4A0E17]">
              Ministry Hearing
            </p>
            <h1 className="font-[var(--font-display)] text-2xl sm:text-3xl font-black text-[#141413]">
              {CONTENT.verdict.heading}
            </h1>
          </div>
        </div>

        <OfficialStamp text={CONTENT.verdict.stamp} rotate={-4} />
      </div>

      {/* Main 2-column Verdict Box matching sketch */}
      <div className="mt-5 grid gap-5 rounded-lg border-2 border-[#141413] bg-[#FFFDF8] p-5 sm:p-6 md:grid-cols-[1.15fr_0.85fr] md:items-center">
        <div className="space-y-4">
          <motion.p
            key={currentStage.heading}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="font-[var(--font-display)] text-xl sm:text-2xl font-extrabold leading-snug text-[#4A0E17]"
          >
            {currentStage.heading}
          </motion.p>

          <div className="pt-1">
            <StickyNote
              key={currentStage.note}
              text={currentStage.note}
              rotate={rejectionStage % 2 === 0 ? 2 : -2}
            />
          </div>
        </div>

        <GifPlaceholder
          key={currentStage.gifKey}
          assetKey={currentStage.gifKey}
          chaosLevel={rejectionStage + 1}
        />
      </div>

      {/* Action Buttons */}
      <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
        <ActionButton
          onClick={handleRejectClick}
          playSound={playSound}
          soundKey="reject"
          variant="secondary"
          icon={<Clock className="h-4 w-4" />}
          className="w-full sm:w-auto"
        >
          {currentStage.buttonLabel}
        </ActionButton>

        <motion.div
          animate={{ x: activeOffset.x, y: activeOffset.y }}
          transition={{ type: 'spring', stiffness: 420, damping: 24 }}
          onMouseEnter={triggerMagnetDodge}
          onPointerDown={(e) => {
            if (!isApprovalUnlocked) {
              e.preventDefault();
              triggerMagnetDodge();
            }
          }}
          className="relative z-20 w-full sm:w-auto"
        >
          <ActionButton
            onClick={handleAcceptClick}
            playSound={playSound}
            soundKey={isApprovalUnlocked ? 'success' : 'alert'}
            variant="primary"
            icon={<Check className="h-4 w-4" />}
            ariaLabel={
              isApprovalUnlocked
                ? CONTENT.verdict.acceptButton
                : 'Promise will be fulfilled (explore rejection options first)'
            }
            className="w-full sm:w-auto"
          >
            {CONTENT.verdict.acceptButton}
          </ActionButton>
        </motion.div>
      </div>
    </div>
  );
}
