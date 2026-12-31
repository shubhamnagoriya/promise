import { motion } from 'framer-motion';

interface MinistrySealProps {
  size?: number;
  className?: string;
}

export function MinistrySeal({ size = 44, className = '' }: MinistrySealProps) {
  return (
    <div
      className={`relative inline-flex items-center justify-center select-none ${className}`}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <motion.svg
        viewBox="0 0 100 100"
        className="h-full w-full text-[#4A0E17]"
        animate={{ rotate: 360 }}
        transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
      >
        <defs>
          <path
            id="sealCircle"
            d="M 50, 50 m -36, 0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
          />
        </defs>
        <circle
          cx="50"
          cy="50"
          r="46"
          fill="#FAF6EE"
          stroke="#4A0E17"
          strokeWidth="3"
          strokeDasharray="4 3"
        />
        <circle
          cx="50"
          cy="50"
          r="26"
          fill="none"
          stroke="#C81E32"
          strokeWidth="2"
        />
        <text
          fill="#4A0E17"
          fontSize="8.3"
          fontWeight="700"
          letterSpacing="1.6"
          fontFamily="monospace"
        >
          <textPath href="#sealCircle" startOffset="0%">
            MINISTRY OF PENDING PROMISES • 2027 •
          </textPath>
        </text>
      </motion.svg>
      <span className="absolute font-mono text-[9px] font-black text-[#C81E32]">
        MPP
      </span>
    </div>
  );
}
