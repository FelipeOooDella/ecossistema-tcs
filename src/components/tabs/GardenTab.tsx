'use client'
import { useState } from 'react';
import EssenceSphere from '@/components/garden/EssenceSphere';
import ScenarioRender from '@/components/garden/ScenarioRender';

const ESSENCE_MAX = 200;

export default function GardenTab() {
  const [coins, setCoins] = useState(340);
  const [essence, setEssence] = useState(85);
  const [level, setLevel] = useState(1);
  const [showLevelUp, setShowLevelUp] = useState(false);

  const handleTransfer = (amount: number) => {
    const newEssence = essence + amount;
    setCoins((c) => c - amount);

    if (newEssence >= ESSENCE_MAX) {
      // Level up!
      setLevel((l) => l + 1);
      setEssence(newEssence - ESSENCE_MAX);
      setShowLevelUp(true);
      setTimeout(() => setShowLevelUp(false), 3000);
    } else {
      setEssence(newEssence);
    }
  };

  return (
    <div className="space-y-5">
      <h1 className="text-3xl font-extrabold text-center text-cozy-dark tracking-wide pt-1">
        Jardim TCS 🌱
      </h1>
      <p className="text-center text-cozy-dark/60 text-xs font-semibold">
        Alimente a esfera com essências e veja o jardim evoluir!
      </p>

      {/* Level up banner */}
      {showLevelUp && (
        <div className="bg-cozy-accent text-cozy-dark rounded-2xl p-4 text-center font-extrabold shadow-lg animate-pulse">
          🎉 O Jardim Evoluiu para o Nível {level}! 🎉
        </div>
      )}

      {/* Cenário atual */}
      <ScenarioRender level={level} />

      {/* Esfera de essência */}
      <EssenceSphere
        current={essence}
        max={ESSENCE_MAX}
        coins={coins}
        onTransfer={handleTransfer}
      />

      {/* Info de como ganhar essências */}
      <div className="bg-cozy-brown/10 rounded-2xl border border-cozy-brown/30 p-4 space-y-2">
        <h3 className="font-extrabold text-cozy-brown text-sm">🪙 Como ganhar Essências?</h3>
        <div className="space-y-1">
          {[
            { action: 'Enviar Mensagem do Dia', reward: '+1 essência' },
            { action: 'Dar um Conselho', reward: '+1 essência' },
            { action: 'Receber reação positiva', reward: '+2 essências bônus' },
          ].map((item, i) => (
            <div key={i} className="flex justify-between items-center text-xs">
              <span className="text-cozy-dark/70 font-semibold">• {item.action}</span>
              <span className="text-cozy-dark font-extrabold bg-cozy-accent/30 px-2 py-0.5 rounded-full">{item.reward}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
