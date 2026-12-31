import { useState } from 'react';
import { motion } from 'framer-motion';
import { Film, Sparkles } from 'lucide-react';
import { GIF_ASSETS } from '../data/assets';

interface GifPlaceholderProps {
  assetKey: keyof typeof GIF_ASSETS;
  chaosLevel?: number;
  className?: string;
}

export function GifPlaceholder({
  assetKey,
  chaosLevel = 0,
  className = '',
}: GifPlaceholderProps) {
  const asset = GIF_ASSETS[assetKey];
  const [imgError, setImgError] = useState(false);
  const [loaded, setLoaded] = useState(false);

  if (!asset) return null;

  const showRealGif = asset.enabled && !imgError;

  return (
    <div
      className={`relative overflow-hidden rounded-lg border-2 border-[#141413] bg-[#EFE8D8] shadow-dossier ${className}`}
    >
      {/* Top dossier bar */}
      <div className="flex items-center justify-between border-b-2 border-[#141413] bg-[#141413] px-3 py-1.5 text-[10px] font-mono uppercase tracking-widest text-[#FAF6EE]">
        <span className="flex items-center gap-1.5 truncate">
          <Film className="h-3 w-3 shrink-0 text-[#FDE047]" />
          <span className="truncate">{asset.placeholderLabel}</span>
        </span>
        <span className="ml-2 shrink-0 rounded bg-[#C81E32] px-1.5 py-0.5 text-[9px] font-bold text-[#FAF6EE]">
          {asset.stickerTag}
        </span>
      </div>

      {showRealGif ? (
        <div className="relative h-36 sm:h-48 w-full bg-[#141413]/5">
          {!loaded && (
            <div className="absolute inset-0 flex items-center justify-center font-mono text-xs text-[#4A0E17]/70 animate-pulse">
              Loading visual evidence...
            </div>
          )}
          <motion.img
            src={asset.path}
            alt={asset.placeholderSubtext}
            loading="eager"
            onLoad={() => setLoaded(true)}
            onError={() => setImgError(true)}
            initial={{ opacity: 0.4 }}
            animate={{ opacity: loaded ? 1 : 0.4 }}
            transition={{ duration: 0.25 }}
            className="h-full w-full object-cover"
          />
        </div>
      ) : (
        <div className="relative flex h-36 sm:h-44 flex-col items-center justify-center gap-2 px-4 text-center">
          <motion.div
            animate={
              chaosLevel >= 4
                ? { rotate: [-4, 4, -4], scale: [1, 1.08, 1] }
                : { scale: [1, 1.05, 1] }
            }
            transition={{ duration: 1.6, repeat: Infinity }}
            className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-dashed border-[#4A0E17] bg-[#FAF6EE]"
          >
            <Sparkles className="h-5 w-5 text-[#C81E32]" />
          </motion.div>

          <p className="max-w-xs font-mono text-xs font-medium text-[#4A0E17]">
            {asset.placeholderSubtext}
          </p>
          <span className="font-mono text-[10px] text-[#141413]/55">
            {asset.path}
          </span>
        </div>
      )}
    </div>
  );
}
