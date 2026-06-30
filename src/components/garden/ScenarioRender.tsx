'use client'

interface ScenarioRenderProps {
  level: number;
}

const scenarios = [
  {
    level: 0,
    name: 'Terra Vazia',
    emoji: '🌍',
    description: 'O jardim aguarda as primeiras essências...',
    bg: 'from-amber-100 to-amber-50',
    elements: ['🪨', '🪨', '🌫️'],
  },
  {
    level: 1,
    name: 'Primeiros Brotos',
    emoji: '🌱',
    description: 'Pequenos brotos começam a surgir!',
    bg: 'from-green-100 to-emerald-50',
    elements: ['🌱', '🌱', '🌿'],
  },
  {
    level: 2,
    name: 'Flores Desabrochando',
    emoji: '🌸',
    description: 'As flores enchem o jardim de cores!',
    bg: 'from-pink-100 to-green-50',
    elements: ['🌸', '🌼', '🌺'],
  },
  {
    level: 3,
    name: 'Árvore Jovem',
    emoji: '🌳',
    description: 'Uma bela árvore cresce no jardim!',
    bg: 'from-emerald-100 to-green-50',
    elements: ['🌳', '🌸', '🦋'],
  },
  {
    level: 4,
    name: 'Jardim Florescente',
    emoji: '🌺',
    description: 'O jardim está em pleno florescimento!',
    bg: 'from-purple-100 to-pink-50',
    elements: ['🌺', '🌻', '🦜'],
  },
  {
    level: 5,
    name: 'Floresta Encantada',
    emoji: '🌲',
    description: 'Uma floresta mágica tomou conta do espaço!',
    bg: 'from-teal-100 to-emerald-50',
    elements: ['🌲', '🦌', '🍄'],
  },
];

export default function ScenarioRender({ level }: ScenarioRenderProps) {
  const scenario = scenarios[Math.min(level, scenarios.length - 1)];
  const nextScenario = scenarios[Math.min(level + 1, scenarios.length - 1)];

  return (
    <div className="space-y-3">
      {/* Cena visual */}
      <div className={`bg-gradient-to-b ${scenario.bg} rounded-2xl border-2 border-cozy-card p-5 text-center space-y-2 shadow-inner`}>
        <div className="text-5xl animate-bounce-slow">{scenario.emoji}</div>
        <h3 className="font-extrabold text-cozy-dark text-base">{scenario.name}</h3>
        <p className="text-xs text-cozy-dark/60 font-semibold">{scenario.description}</p>

        {/* Elementos decorativos */}
        <div className="flex justify-center gap-4 pt-1">
          {scenario.elements.map((el, i) => (
            <span key={i} className="text-2xl">{el}</span>
          ))}
        </div>

        {/* Badge do nível */}
        <div className="inline-block bg-cozy-dark text-white text-xs font-extrabold px-3 py-1 rounded-full mt-2">
          Nível {level} ★
        </div>
      </div>

      {/* Próximo nível */}
      {level < scenarios.length - 1 && (
        <div className="bg-white/50 rounded-xl border border-cozy-card p-3 flex items-center gap-3">
          <div className="text-2xl">{nextScenario.emoji}</div>
          <div>
            <p className="text-xs font-extrabold text-cozy-dark">Próximo: {nextScenario.name}</p>
            <p className="text-[10px] text-cozy-dark/60">Encha a esfera para evoluir!</p>
          </div>
          <div className="ml-auto text-cozy-dark/40 text-lg">→</div>
        </div>
      )}
    </div>
  );
}
