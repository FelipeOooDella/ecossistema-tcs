'use client'

interface EssenceSphereProps {
  current: number;
  max: number;
  coins: number;
  onTransfer: (amount: number) => void;
}

export default function EssenceSphere({ current, max, coins, onTransfer }: EssenceSphereProps) {
  const percent = Math.min((current / max) * 100, 100);
  const remaining = max - current;

  const handleTransfer = () => {
    const available = Math.min(coins, remaining);
    if (available > 0) {
      onTransfer(available);
    }
  };

  return (
    <div className="flex flex-col items-center space-y-4">
      {/* Esfera SVG */}
      <div className="relative w-44 h-44">
        <svg viewBox="0 0 176 176" className="w-full h-full drop-shadow-xl">
          {/* Gradiente */}
          <defs>
            <radialGradient id="sphereGrad" cx="40%" cy="35%" r="60%">
              <stop offset="0%" stopColor="#C5D8A4" />
              <stop offset="60%" stopColor="#5B7043" />
              <stop offset="100%" stopColor="#3a4d28" />
            </radialGradient>
            <radialGradient id="fillGrad" cx="50%" cy="80%" r="70%">
              <stop offset="0%" stopColor="#F2D06B" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#e6a820" stopOpacity="0.7" />
            </radialGradient>
            <clipPath id="sphereClip">
              <circle cx="88" cy="88" r="80" />
            </clipPath>
          </defs>

          {/* Fundo da esfera */}
          <circle cx="88" cy="88" r="80" fill="url(#sphereGrad)" />

          {/* Preenchimento (essência) */}
          <rect
            x="8"
            y={8 + (160 - (160 * percent) / 100)}
            width="160"
            height={(160 * percent) / 100}
            fill="url(#fillGrad)"
            clipPath="url(#sphereClip)"
            className="transition-all duration-700"
          />

          {/* Brilho */}
          <ellipse cx="68" cy="58" rx="20" ry="12" fill="white" opacity="0.18" />

          {/* Borda */}
          <circle cx="88" cy="88" r="80" fill="none" stroke="#5B7043" strokeWidth="3" />

          {/* Percentual no centro */}
          <text x="88" y="84" textAnchor="middle" className="font-bold" fill="white" fontSize="22" fontWeight="800" fontFamily="Nunito, sans-serif">
            {Math.round(percent)}%
          </text>
          <text x="88" y="104" textAnchor="middle" fill="white" fontSize="12" fontFamily="Nunito, sans-serif" opacity="0.85">
            {current}/{max}
          </text>
        </svg>

        {/* Label externo */}
        <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-cozy-accent text-cozy-dark text-[10px] font-extrabold px-3 py-1 rounded-full shadow-md whitespace-nowrap">
          Essência da Vida ✨
        </div>
      </div>

      {/* Visor de transferência */}
      <div className="bg-white/70 rounded-2xl border-2 border-cozy-card p-4 w-full space-y-3">
        <div className="flex justify-between items-center">
          <span className="text-sm font-bold text-cozy-dark">Suas moedas:</span>
          <span className="text-cozy-dark font-extrabold text-lg">🪙 {coins}</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-sm font-bold text-cozy-dark">Para completar:</span>
          <span className="text-cozy-dark/70 font-bold text-sm">{remaining} essências</span>
        </div>
        <button
          onClick={handleTransfer}
          disabled={coins === 0 || current >= max}
          className="w-full bg-cozy-dark text-white py-2 rounded-xl font-bold text-sm hover:bg-cozy-dark/80 transition-all disabled:opacity-40 disabled:cursor-not-allowed"
        >
          {current >= max ? '⭐ Esfera Cheia!' : `Transferir ${Math.min(coins, remaining)} essências →`}
        </button>
      </div>
    </div>
  );
}
