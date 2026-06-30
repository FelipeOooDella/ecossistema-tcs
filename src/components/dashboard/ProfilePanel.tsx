'use client'

interface ProfileData {
  name: string;
  age: number;
  genderIcon: string;
  activeTimeDays: number;
  messagesSent: number;
  advicesGiven: number;
  coins: number;
  rating: number;
}

const mockProfile: ProfileData = {
  name: 'Ana Colaboradora',
  age: 28,
  genderIcon: '♀️',
  activeTimeDays: 47,
  messagesSent: 23,
  advicesGiven: 11,
  coins: 340,
  rating: 4.7,
};

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <span
          key={star}
          className={`text-lg ${star <= Math.round(rating) ? 'text-cozy-accent' : 'text-cozy-dark/20'}`}
        >
          ★
        </span>
      ))}
      <span className="text-xs font-bold text-cozy-dark/60 ml-1">({rating.toFixed(1)})</span>
    </div>
  );
}

export default function ProfilePanel() {
  const p = mockProfile;

  return (
    <div className="bg-white/70 rounded-2xl border-2 border-cozy-card shadow-md p-4 space-y-3">
      {/* Cabeçalho do Perfil */}
      <div className="flex items-center gap-3">
        <div className="w-16 h-16 rounded-full bg-cozy-card flex items-center justify-center text-3xl shadow-inner border-2 border-cozy-dark/20">
          {p.genderIcon}
        </div>
        <div>
          <h2 className="text-lg font-extrabold text-cozy-dark leading-tight">{p.name}</h2>
          <p className="text-xs text-cozy-dark/60 font-semibold">{p.age} anos</p>
          <StarRating rating={p.rating} />
        </div>
        <div className="ml-auto text-right">
          <div className="bg-cozy-accent rounded-xl px-3 py-1 shadow-sm">
            <p className="text-cozy-dark font-extrabold text-lg leading-tight">{p.coins}</p>
            <p className="text-cozy-dark/70 text-[10px] font-bold">essências</p>
          </div>
        </div>
      </div>

      {/* Stats em linha */}
      <div className="grid grid-cols-3 gap-2 pt-1">
        <div className="bg-cozy-bg rounded-xl p-2 text-center border border-cozy-card">
          <p className="text-cozy-dark font-extrabold text-base">{p.activeTimeDays}</p>
          <p className="text-cozy-dark/60 text-[10px] font-bold leading-tight">dias ativo</p>
        </div>
        <div className="bg-cozy-bg rounded-xl p-2 text-center border border-cozy-card">
          <p className="text-cozy-dark font-extrabold text-base">{p.messagesSent}</p>
          <p className="text-cozy-dark/60 text-[10px] font-bold leading-tight">mensagens</p>
        </div>
        <div className="bg-cozy-bg rounded-xl p-2 text-center border border-cozy-card">
          <p className="text-cozy-dark font-extrabold text-base">{p.advicesGiven}</p>
          <p className="text-cozy-dark/60 text-[10px] font-bold leading-tight">conselhos</p>
        </div>
      </div>
    </div>
  );
}
