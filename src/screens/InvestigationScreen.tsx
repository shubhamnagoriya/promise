import { useEffect } from 'react';
import { FileSearch, FolderOpen } from 'lucide-react';
import { CONTENT } from '../data/content';
import type { SoundKey } from '../data/assets';
import { ActionButton } from '../components/ActionButton';
import { OfficialStamp } from '../components/OfficialStamp';
import { GifPlaceholder } from '../components/GifPlaceholder';
import { StickyNote } from '../components/StickyNote';

interface InvestigationScreenProps {
  onNext: () => void;
  playSound: (key: SoundKey) => void;
}

export function InvestigationScreen({ onNext, playSound }: InvestigationScreenProps) {
  useEffect(() => {
    playSound('stamp');
  }, [playSound]);

  return (
    <div className="relative">
      {/* Folder tab */}
      <div className="inline-flex items-center gap-2 rounded-t-lg border-2 border-b-0 border-[#141413] bg-[#FDE047] px-4 py-1.5 font-mono text-xs font-bold uppercase tracking-wider text-[#141413]">
        <FolderOpen className="h-3.5 w-3.5" />
        <span>DOSSIER // {CONTENT.investigation.meta[0].value}</span>
      </div>

      <div className="relative rounded-b-xl rounded-tr-xl border-2 border-[#141413] bg-[#FAF6EE] p-5 sm:p-8 shadow-dossier-lg">
        <div className="flex flex-wrap items-start justify-between gap-3 border-b-2 border-[#141413] pb-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-[#4A0E17]">
              Official Case File
            </p>
            <h1 className="font-[var(--font-display)] text-2xl sm:text-3xl font-extrabold text-[#141413]">
              The Missing Indore Visit
            </h1>
          </div>
          <OfficialStamp text={CONTENT.investigation.stamp} rotate={5} />
        </div>

        {/* Metadata grid */}
        <dl className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          {CONTENT.investigation.meta.map((item) => (
            <div
              key={item.label}
              className="rounded-md border border-[#141413] bg-[#FFFDF8] p-2.5"
            >
              <dt className="font-mono text-[10px] uppercase tracking-wider text-[#141413]/60">
                {item.label}
              </dt>
              <dd className="mt-0.5 font-mono text-xs sm:text-sm font-bold text-[#4A0E17]">
                {item.value}
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-5 grid gap-5 md:grid-cols-[1.15fr_0.85fr] md:items-center">
          <div className="space-y-3 text-sm sm:text-base leading-relaxed text-[#141413]">
            {CONTENT.investigation.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <div className="pt-2">
              <StickyNote text={CONTENT.investigation.stickyNote} rotate={-2} />
            </div>
          </div>

          <GifPlaceholder assetKey="investigation" />
        </div>

        <div className="mt-6 flex justify-end border-t-2 border-dashed border-[#141413]/20 pt-5">
          <ActionButton
            onClick={onNext}
            playSound={playSound}
            soundKey="evidence"
            icon={<FileSearch className="h-4 w-4" />}
          >
            {CONTENT.investigation.buttonLabel}
          </ActionButton>
        </div>
      </div>
    </div>
  );
}
