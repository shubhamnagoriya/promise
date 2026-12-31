import { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { CheckCircle2, PhoneCall, ShieldCheck } from 'lucide-react';
import { APP_CONFIG } from '../data/config';
import { CONTENT } from '../data/content';
import type { SoundKey } from '../data/assets';
import { ActionButton } from '../components/ActionButton';
import { CertificateCard } from '../components/CertificateCard';
import { GifPlaceholder } from '../components/GifPlaceholder';
import { OfficialStamp } from '../components/OfficialStamp';

interface AcceptedScreenProps {
  onComplete: () => void;
  playSound: (key: SoundKey, options?: { fromUserGesture?: boolean }) => void;
}

export function AcceptedScreen({ onComplete, playSound }: AcceptedScreenProps) {
  useEffect(() => {
    playSound('success');
    const colors = ['#C81E32', '#FDE047', '#4A0E17', '#10B981'];
    confetti({
      particleCount: 85,
      spread: 80,
      origin: { y: 0.55 },
      colors,
    });
  }, [playSound]);

  return (
    <div className="relative rounded-xl border-2 border-[#141413] bg-[#FAF6EE] p-4 sm:p-7 shadow-dossier-lg">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-[#141413] pb-3.5">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg border-2 border-[#141413] bg-emerald-600 text-[#FAF6EE]">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-widest text-emerald-800">
              Preliminary Round Cleared
            </p>
            <h1 className="font-[var(--font-display)] text-xl sm:text-3xl font-black text-[#141413]">
              {CONTENT.accepted.heading}
            </h1>
          </div>
        </div>

        <OfficialStamp text={CONTENT.accepted.stamp} color="cherry" rotate={-5} />
      </div>

      {/* Animated Official Certificate */}
      <div className="mt-4">
        <CertificateCard />
      </div>

      <div className="mt-4 grid gap-4 md:grid-cols-[1.2fr_0.8fr] md:items-center">
        <div className="space-y-2.5 text-sm leading-relaxed text-[#141413]">
          {CONTENT.accepted.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}

          <div className="rounded-lg border-2 border-[#141413] bg-[#FDE047] px-3.5 py-2.5 text-center shadow-dossier">
            <p className="font-[var(--font-display)] text-base sm:text-lg font-black text-[#141413]">
              {CONTENT.accepted.exactPhrase}
            </p>
          </div>

          <div className="space-y-0.5 text-xs sm:text-sm text-[#4A0E17] font-medium">
            {CONTENT.accepted.postScript.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
        </div>

        <GifPlaceholder assetKey="accepted" />
      </div>

      <div className="mt-5 flex flex-col gap-3 border-t-2 border-dashed border-[#141413]/20 pt-4 sm:flex-row sm:items-center sm:justify-between">
        <ActionButton
          href={`tel:${APP_CONFIG.phoneNumber}`}
          playSound={playSound}
          soundKey="click"
          variant="primary"
          icon={<PhoneCall className="h-4 w-4" />}
          ariaLabel={`Call ${APP_CONFIG.creatorName} at ${APP_CONFIG.phoneDisplay}`}
          className="w-full sm:w-auto"
        >
          {CONTENT.accepted.callButton}
        </ActionButton>

        <ActionButton
          onClick={onComplete}
          playSound={playSound}
          soundKey="celebrate"
          variant="burgundy"
          icon={<CheckCircle2 className="h-4 w-4" />}
          className="w-full sm:w-auto"
        >
          {CONTENT.accepted.completeButton}
        </ActionButton>
      </div>
    </div>
  );
}
