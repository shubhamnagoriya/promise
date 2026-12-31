import { useState } from 'react';
import { motion } from 'framer-motion';
import { Award } from 'lucide-react';
import { CONTENT } from '../data/content';
import { MinistrySeal } from './MinistrySeal';
import { OfficialStamp } from './OfficialStamp';

export function CertificateCard() {
  const cert = CONTENT.accepted.certificate;
  const [acceptanceDate] = useState(() =>
    new Date().toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    }),
  );

  return (
    <motion.section
      aria-label={cert.title}
      initial={{ opacity: 0, y: 12, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className="relative overflow-hidden rounded-xl border-2 border-[#141413] bg-[#FFFDF8] p-4 sm:p-5 shadow-dossier"
    >
      {/* Inner double-frame border */}
      <div className="rounded-lg border border-dashed border-[#4A0E17]/45 p-3.5 sm:p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Award className="h-4 w-4 text-[#C81E32]" />
            <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#4A0E17]">
              {cert.organization}
            </span>
          </div>
          <span className="rounded bg-[#141413] px-2 py-0.5 font-mono text-[10px] font-bold text-[#FDE047]">
            {cert.caseId}
          </span>
        </div>

        <h2 className="mt-2 font-[var(--font-display)] text-xl sm:text-2xl font-black text-[#141413]">
          {cert.title}
        </h2>

        <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[#141413]/90">
          {cert.text}
        </p>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-dashed border-[#141413]/20 pt-3">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-wider text-[#141413]/60">
              Status
            </p>
            <p className="font-mono text-xs font-bold text-emerald-700">
              {cert.status}
            </p>
            <p className="mt-0.5 font-mono text-[10px] text-[#141413]/60">
              Issued: {acceptanceDate}
            </p>
          </div>

          {/* Animated SVG Signature */}
          <div className="flex flex-col items-center">
            <svg
              viewBox="0 0 140 42"
              className="h-8 w-28 text-[#4A0E17]"
              fill="none"
              aria-hidden="true"
            >
              <motion.path
                d="M10 30 C 20 8, 32 34, 44 18 C 52 8, 60 32, 72 22 C 84 12, 92 28, 108 18 C 116 14, 124 22, 132 16"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.1, delay: 0.25, ease: 'easeInOut' }}
              />
            </svg>
            <span className="border-t border-[#141413]/30 pt-0.5 font-mono text-[9px] uppercase tracking-wider text-[#141413]/70">
              {cert.signatureLabel}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <OfficialStamp text={cert.stampText} color="cherry" rotate={-5} />
            <MinistrySeal size={36} />
          </div>
        </div>
      </div>
    </motion.section>
  );
}
