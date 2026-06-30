'use client'
import { useState } from 'react';
import FloatingBalloon from '@/components/ui/FloatingBalloon';

const campanhas = [
  { id: 1, title: '🧥 Campanha do Agasalho', desc: 'Doe roupas de frio até 30/07' },
  { id: 2, title: '🐾 Adote um Pet', desc: 'Ajude animais a encontrar um lar' },
  { id: 3, title: '🌳 Plante uma Árvore', desc: 'Reflorestamento da região' },
];

const novidades = [
  { id: 1, title: '🎉 Nova Comunidade!', desc: 'Comunidade de Leitura aberta' },
  { id: 2, title: '✨ Jardim Atualizado', desc: 'Nova fase do Jardim TCS disponível' },
  { id: 3, title: '📬 Correio Expandido', desc: 'Novos tipos de mensagem chegando' },
];

function BalloonCarousel({ items }: { items: typeof campanhas }) {
  const [active, setActive] = useState(0);

  const prev = () => setActive((a) => (a === 0 ? items.length - 1 : a - 1));
  const next = () => setActive((a) => (a === items.length - 1 ? 0 : a + 1));

  const getIndex = (offset: number) => (active + offset + items.length) % items.length;

  return (
    <div className="flex items-center justify-center gap-2 py-2">
      <button onClick={prev} className="text-cozy-dark/60 hover:text-cozy-dark text-xl font-bold px-1">‹</button>

      {/* Balão esquerdo (menor) */}
      <div className="opacity-50 scale-75 transition-all">
        <FloatingBalloon size="md" onClick={() => setActive(getIndex(-1))}>
          <span className="text-xs leading-tight">{items[getIndex(-1)].title}</span>
        </FloatingBalloon>
      </div>

      {/* Balão central (ativo) */}
      <FloatingBalloon size="lg" isActive>
        <div className="space-y-1">
          <p className="font-extrabold text-xs leading-tight">{items[active].title}</p>
          <p className="text-[10px] opacity-80 leading-tight">{items[active].desc}</p>
        </div>
      </FloatingBalloon>

      {/* Balão direito (menor) */}
      <div className="opacity-50 scale-75 transition-all">
        <FloatingBalloon size="md" onClick={() => setActive(getIndex(1))}>
          <span className="text-xs leading-tight">{items[getIndex(1)].title}</span>
        </FloatingBalloon>
      </div>

      <button onClick={next} className="text-cozy-dark/60 hover:text-cozy-dark text-xl font-bold px-1">›</button>
    </div>
  );
}

export default function NewsBoard() {
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-extrabold text-cozy-dark text-center tracking-wide">
        📌 Mural TCS
      </h2>

      {/* Campanhas */}
      <div className="bg-white/60 rounded-2xl border-2 border-cozy-card p-3">
        <h3 className="font-extrabold text-cozy-dark text-sm mb-1 text-center">
          📣 Campanhas TCS
        </h3>
        <BalloonCarousel items={campanhas} />
      </div>

      {/* Novidades */}
      <div className="bg-white/60 rounded-2xl border-2 border-cozy-card p-3">
        <h3 className="font-extrabold text-cozy-dark text-sm mb-1 text-center">
          🌟 Novidades TCS
        </h3>
        <BalloonCarousel items={novidades} />
      </div>
    </div>
  );
}
