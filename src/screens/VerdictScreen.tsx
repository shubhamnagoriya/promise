import { useEffect } from 'react';
import { Check, Gavel, Clock } from 'lucide-react';
import { CONTENT } from '../data/content';
import type { SoundKey } from '../data/assets';
import { ActionButton } from '../components/ActionButton';
import { OfficialStamp } from '../components/OfficialStamp';
import { StickyNote } from '../components/StickyNote';

interface VerdictScreenProps {
  onAccept: () => void;
  onReject: () => void;
  playSound: (key: SoundKey) => void;
}

export function VerdictScreen({
  onAccept,
  onReject,
  playSound,
}: VerdictScreenProps) {
  useEffect(() => {
    playSound('stamp');
  }, [playSound]);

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

      <div className="mt-5 space-y-4 rounded-lg border-2 border-[#141413] bg-[#FFFDF8] p-5 sm:p-6">
        <p className="text-sm sm:text-base leading-relaxed text-[#141413]/90">
          {CONTENT.verdict.paragraphs[0]}
        </p>

        <p className="font-[var(--font-display)] text-lg sm:text-2xl font-extrabold leading-snug text-[#4A0E17]">
          {CONTENT.verdict.paragraphs[1]}
        </p>

        <div className="pt-1">
          <StickyNote text={CONTENT.verdict.stickyNote} rotate={2} />
        </div>
      </div>

      <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
        <ActionButton
          onClick={onReject}
          playSound={playSound}
          soundKey="reject"
          variant="secondary"
          icon={<Clock className="h-4 w-4" />}
          className="w-full sm:w-auto"
        >
          {CONTENT.verdict.rejectButton}
        </ActionButton>

        <ActionButton
          onClick={onAccept}
          playSound={playSound}
          soundKey="success"
          variant="primary"
          icon={<Check className="h-4 w-4" />}
          className="w-full sm:w-auto"
        >
          {CONTENT.verdict.acceptButton}
        </ActionButton>
      </div>
    </div>
  );
}
