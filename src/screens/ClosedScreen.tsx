import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Power, RotateCcw, CheckCircle2 } from 'lucide-react';
import { CONTENT } from '../data/content';
import type { SoundKey } from '../data/assets';
import { ActionButton } from '../components/ActionButton';
import { GifPlaceholder } from '../components/GifPlaceholder';
import { OfficialStamp } from '../components/OfficialStamp';

interface ClosedScreenProps {
  onRestart: () => void;
  playSound: (key: SoundKey) => void;
}

export function ClosedScreen({ onRestart, playSound }: ClosedScreenProps) {
  const [phase, setPhase] = useState<'summary' | 'shutting-down' | 'closed'>('summary');
  const [shutdownStep, setShutdownStep] = useState<number>(0);

  useEffect(() => {
    playSound('closed');
  }, [playSound]);

  useEffect(() => {
    if (phase !== 'shutting-down') return;

    if (shutdownStep < CONTENT.closed.shutdownMessages.length) {
      const t = window.setTimeout(() => {
        setShutdownStep((prev) => prev + 1);
        playSound('boot');
      }, 650);
      return () => window.clearTimeout(t);
    }

    const doneTimer = window.setTimeout(() => {
      playSound('shutdown');
      setPhase('closed');
      try {
        window.close();
      } catch {
        // Normal browser tabs block script-initiated window.close()
      }
    }, 500);

    return () => window.clearTimeout(doneTimer);
  }, [phase, shutdownStep, playSound]);

  const handleBeginShutdown = () => {
    setShutdownStep(1);
    setPhase('shutting-down');
  };

  if (phase === 'closed') {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        className="mx-auto max-w-lg rounded-xl border-2 border-[#141413] bg-[#141413] p-6 sm:p-8 text-center text-[#FAF6EE] shadow-dossier-lg"
      >
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#FDE047] text-[#FDE047]">
          <Power className="h-6 w-6" />
        </div>

        <h1 className="font-mono text-lg sm:text-xl font-bold text-[#FDE047]">
          {CONTENT.closed.closedMessage}
        </h1>

        <p className="mt-2 font-mono text-xs text-[#FAF6EE]/65">
          Session archived under Case ID IND-2027-001.
        </p>

        <div className="mt-6">
          <ActionButton
            onClick={onRestart}
            playSound={playSound}
            soundKey="click"
            variant="warning"
            icon={<RotateCcw className="h-4 w-4" />}
          >
            {CONTENT.closed.restartButton}
          </ActionButton>
        </div>
      </motion.div>
    );
  }

  return (
    <div className="relative rounded-xl border-2 border-[#141413] bg-[#FAF6EE] p-5 sm:p-8 shadow-dossier-lg">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-[#141413] pb-4">
        <div>
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#C81E32]">
            {CONTENT.closed.subheading}
          </p>
          <h1 className="font-[var(--font-display)] text-2xl sm:text-4xl font-black tracking-tight text-[#141413]">
            {CONTENT.closed.heading}
          </h1>
        </div>
        <OfficialStamp text={CONTENT.closed.stamp} color="burgundy" rotate={-4} />
      </div>

      <div className="mt-5 grid gap-5 md:grid-cols-[1.15fr_0.85fr] md:items-center">
        <div className="space-y-3 text-sm sm:text-base leading-relaxed text-[#141413]">
          {CONTENT.closed.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}

          <p className="whitespace-pre-line pt-2 font-mono text-xs sm:text-sm font-bold text-[#4A0E17]">
            {CONTENT.closed.signOff}
          </p>
        </div>

        <GifPlaceholder assetKey="closed" />
      </div>

      {phase === 'shutting-down' ? (
        <div className="mt-6 rounded-lg border-2 border-[#141413] bg-[#141413] p-4 font-mono text-xs text-[#FAF6EE]">
          <ul className="space-y-1.5">
            {CONTENT.closed.shutdownMessages.slice(0, shutdownStep).map((msg) => (
              <li key={msg} className="flex items-center gap-2 text-[#FDE047]">
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
                <span>{msg}</span>
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <div className="mt-6 flex flex-col gap-3 border-t-2 border-dashed border-[#141413]/20 pt-5 sm:flex-row sm:items-center sm:justify-between">
          <ActionButton
            onClick={onRestart}
            playSound={playSound}
            soundKey="click"
            variant="secondary"
            icon={<RotateCcw className="h-4 w-4" />}
            className="w-full sm:w-auto"
          >
            {CONTENT.closed.restartButton}
          </ActionButton>

          <ActionButton
            onClick={handleBeginShutdown}
            playSound={playSound}
            soundKey="click"
            variant="burgundy"
            icon={<Power className="h-4 w-4" />}
            className="w-full sm:w-auto"
          >
            Close Portal
          </ActionButton>
        </div>
      )}
    </div>
  );
}
