'use client'
import { useState } from 'react';
import FloatingBalloon from '@/components/ui/FloatingBalloon';

interface Community {
  id: number;
  name: string;
  emoji: string;
  members: number;
}

interface CommunityTopicProps {
  title: string;
  communities: Community[];
}

export default function CommunityTopic({ title, communities }: CommunityTopicProps) {
  const [active, setActive] = useState(0);

  const prev = () => setActive((a) => (a === 0 ? communities.length - 1 : a - 1));
  const next = () => setActive((a) => (a === communities.length - 1 ? 0 : a + 1));

  const getIndex = (offset: number) => (active + offset + communities.length) % communities.length;

  return (
    <div className="bg-white/60 rounded-2xl border-2 border-cozy-card p-3 space-y-2">
      <h3 className="font-extrabold text-cozy-dark text-sm text-center">{title}</h3>

      <div className="flex items-center justify-center gap-2">
        <button onClick={prev} className="text-cozy-dark/60 hover:text-cozy-dark text-xl font-bold px-1">‹</button>

        {/* Balão esquerdo */}
        <div className="opacity-40 scale-75 transition-all">
          <FloatingBalloon size="md" onClick={() => setActive(getIndex(-1))}>
            <div>
              <div className="text-xl">{communities[getIndex(-1)].emoji}</div>
              <div className="text-[10px] leading-tight">{communities[getIndex(-1)].name}</div>
            </div>
          </FloatingBalloon>
        </div>

        {/* Balão central */}
        <FloatingBalloon size="lg" isActive>
          <div className="space-y-1">
            <div className="text-2xl">{communities[active].emoji}</div>
            <div className="font-extrabold text-xs leading-tight">{communities[active].name}</div>
            <div className="text-[10px] opacity-80">{communities[active].members} membros</div>
          </div>
        </FloatingBalloon>

        {/* Balão direito */}
        <div className="opacity-40 scale-75 transition-all">
          <FloatingBalloon size="md" onClick={() => setActive(getIndex(1))}>
            <div>
              <div className="text-xl">{communities[getIndex(1)].emoji}</div>
              <div className="text-[10px] leading-tight">{communities[getIndex(1)].name}</div>
            </div>
          </FloatingBalloon>
        </div>

        <button onClick={next} className="text-cozy-dark/60 hover:text-cozy-dark text-xl font-bold px-1">›</button>
      </div>
    </div>
  );
}
