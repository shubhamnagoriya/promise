import { useEffect } from 'react';
import { ArrowRight, Megaphone } from 'lucide-react';
import { CONTENT } from '../data/content';
import type { SoundKey } from '../data/assets';
import { ActionButton } from '../components/ActionButton';
import { GifPlaceholder } from '../components/GifPlaceholder';
import { OfficialStamp } from '../components/OfficialStamp';
import { StickyNote } from '../components/StickyNote';

interface MandateScreenProps {
  onNext: () => void;
  playSound: (key: SoundKey, options?: { fromUserGesture?: boolean }) => void;
}

export function MandateScreen({ onNext, playSound }: MandateScreenProps) {
  useEffect(() => {
    playSound('mandate');
  }, [playSound]);

  return (
    <div className="relative rounded-xl border-2 border-[#141413] bg-[#FAF6EE] p-5 sm:p-8 shadow-dossier-lg">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-[#141413] pb-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border-2 border-[#141413] bg-[#FDE047] text-[#141413]">
            <Megaphone className="h-5 w-5" />
          </div>
          <div>
            <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#C81E32]">
              {CONTENT.mandate.code}
            </p>
            <h1 className="font-[var(--font-display)] text-2xl sm:text-3xl font-black text-[#141413]">
              {CONTENT.mandate.title}
            </h1>
          </div>
        </div>

        <OfficialStamp text={CONTENT.mandate.stampText} color="cherry" rotate={-4} />
      </div>

      <div className="mt-5 grid gap-5 md:grid-cols-[1.15fr_0.85fr] md:items-center">
        <div className="space-y-3.5 text-sm sm:text-base leading-relaxed text-[#141413]">
          {CONTENT.mandate.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}

          <div className="rounded-lg border-2 border-[#141413] bg-[#FDE047] px-4 py-3 text-center shadow-dossier">
            <p className="font-[var(--font-display)] text-lg sm:text-xl font-black text-[#141413]">
              {CONTENT.mandate.highlightBox}
            </p>
          </div>

          <div className="pt-1">
            <StickyNote text={CONTENT.mandate.stickyNote} rotate={-2} />
          </div>
        </div>

        <GifPlaceholder assetKey="promiseDemand" />
      </div>

      <div className="mt-6 flex justify-end border-t-2 border-dashed border-[#141413]/20 pt-5">
        <ActionButton
          onClick={onNext}
          playSound={playSound}
          soundKey="stamp"
          variant="primary"
          icon={<ArrowRight className="h-4 w-4" />}
        >
          {CONTENT.mandate.buttonLabel}
        </ActionButton>
      </div>
    </div>
  );
}
