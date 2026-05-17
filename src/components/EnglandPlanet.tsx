import { motion } from "framer-motion";

export default function EnglandPlanet({
  onClick,
}: {
  onClick: () => void;
}) {
  return (
    <motion.div
      className="
        group
        fixed
        bottom-28
        left-10
        z-50
        pointer-events-auto
        cursor-pointer
      "
      animate={{ y: [0, -8, 0] }}
      transition={{
        duration: 7,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      onClick={onClick}
    >
      {/* Pulsing red/blue halo */}
      <div
        className="absolute inset-[-30%] rounded-full blur-2xl pointer-events-none animate-planetPulse"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(239,68,68,0.55), rgba(59,130,246,0.4) 50%, transparent 75%)",
        }}
      />

      {/* Planet body */}
      <svg
        width="100"
        height="100"
        viewBox="0 0 100 100"
        className="
          relative
          transition-all
          duration-300
          group-hover:scale-110
          drop-shadow-[0_0_18px_rgba(191,219,254,0.7)]
        "
      >
        <defs>
          <clipPath id="planetClip">
            <circle cx="50" cy="50" r="42" />
          </clipPath>

          {/* Sphere shading: highlight top-left, shadow bottom-right */}
          <radialGradient id="planetSphere" cx="32%" cy="28%" r="78%">
            <stop offset="0%" stopColor="rgba(255,255,255,0.55)" />
            <stop offset="40%" stopColor="rgba(255,255,255,0)" />
            <stop offset="100%" stopColor="rgba(0,0,0,0.5)" />
          </radialGradient>
        </defs>

        {/* Faint outer orbit ring */}
        <circle
          cx="50"
          cy="50"
          r="46"
          fill="none"
          stroke="rgba(255,255,255,0.25)"
          strokeWidth="0.6"
          strokeDasharray="2 3"
        />

        {/* Union Jack — clipped to the planet's circle */}
        <g clipPath="url(#planetClip)">
          {/* Blue field */}
          <rect x="8" y="8" width="84" height="84" fill="#012169" />

          {/* White diagonals (St Andrew) */}
          <line x1="8" y1="8" x2="92" y2="92" stroke="#fff" strokeWidth="14" />
          <line x1="92" y1="8" x2="8" y2="92" stroke="#fff" strokeWidth="14" />

          {/* Red diagonals (St Patrick) */}
          <line x1="8" y1="8" x2="92" y2="92" stroke="#C8102E" strokeWidth="5" />
          <line x1="92" y1="8" x2="8" y2="92" stroke="#C8102E" strokeWidth="5" />

          {/* White cross background (St George surround) */}
          <rect x="40" y="8" width="20" height="84" fill="#fff" />
          <rect x="8" y="40" width="84" height="20" fill="#fff" />

          {/* Red cross (St George) */}
          <rect x="44" y="8" width="12" height="84" fill="#C8102E" />
          <rect x="8" y="44" width="84" height="12" fill="#C8102E" />
        </g>

        {/* Sphere lighting overlay */}
        <circle cx="50" cy="50" r="42" fill="url(#planetSphere)" />

        {/* Rim highlight */}
        <circle
          cx="50"
          cy="50"
          r="42"
          fill="none"
          stroke="rgba(255,255,255,0.25)"
          strokeWidth="1"
        />
      </svg>

      {/* Tooltip */}
      <div
        className="
          absolute
          top-full
          mt-2
          left-1/2
          -translate-x-1/2
          px-3
          py-1
          rounded-md
          text-[11px]
          leading-tight
          text-emerald-200
          bg-zinc-950/90
          border
          border-emerald-400/30
          backdrop-blur
          text-center
          w-[200px]
          opacity-0
          group-hover:opacity-100
          transition-opacity
          pointer-events-none
        "
      >
        All the way across the pond 🇬🇧
        <br />
        Click for your birthday surprise 🎂
      </div>

      <style>{`
        @keyframes planetPulse {
          0%, 100% { opacity: 0.45; transform: scale(1); }
          50%      { opacity: 1;    transform: scale(1.18); }
        }
        .animate-planetPulse {
          animation: planetPulse 3.5s ease-in-out infinite;
        }
      `}</style>
    </motion.div>
  );
}