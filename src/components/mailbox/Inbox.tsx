'use client'
import { useState } from 'react';

type InboxTab = 'messages' | 'advices';

const mockMessages = [
  { id: 1, date: '29/06 às 08:15', text: 'Você é incrível! Continue brilhando no que faz. O mundo precisa de pessoas como você! 🌟' },
  { id: 2, date: '28/06 às 14:30', text: 'Cada pequeno passo conta. Você está no caminho certo, não desista!' },
  { id: 3, date: '27/06 às 10:00', text: 'Hoje vai ser um dia incrível para você. Acredite no seu potencial! 💚' },
];

const mockAdvices = [
  { id: 1, date: '29/06 às 11:20', text: 'Tente conversar com seu gestor de forma aberta. Muitas vezes ele não percebe a carga que você está carregando. Comunicação é sempre o primeiro passo.' },
  { id: 2, date: '27/06 às 16:45', text: 'Foca no que você pode controlar. Um passo de cada vez faz a diferença no longo prazo.' },
];

export default function Inbox() {
  const [tab, setTab] = useState<InboxTab>('messages');

  const items = tab === 'messages' ? mockMessages : mockAdvices;

  return (
    <div className="space-y-3">
      <h3 className="font-extrabold text-cozy-brown text-center">📥 Caixa de Entrada TCS</h3>

      <div className="flex gap-2">
        <button
          onClick={() => setTab('messages')}
          className={`flex-1 rounded-xl py-2 font-bold text-sm transition-all relative ${tab === 'messages' ? 'bg-cozy-dark text-white' : 'bg-white text-cozy-dark border-2 border-cozy-card'}`}
        >
          Mensagens
          {tab !== 'messages' && (
            <span className="absolute -top-2 -right-2 bg-red-400 text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full">
              {mockMessages.length}
            </span>
          )}
        </button>
        <button
          onClick={() => setTab('advices')}
          className={`flex-1 rounded-xl py-2 font-bold text-sm transition-all relative ${tab === 'advices' ? 'bg-cozy-dark text-white' : 'bg-white text-cozy-dark border-2 border-cozy-card'}`}
        >
          Conselhos
          {tab !== 'advices' && mockAdvices.length > 0 && (
            <span className="absolute -top-2 -right-2 bg-red-400 text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full">
              {mockAdvices.length}
            </span>
          )}
        </button>
      </div>

      <div className="space-y-2">
        {items.map((item) => (
          <div key={item.id} className="bg-white/80 rounded-xl p-3 border border-cozy-card shadow-sm">
            <p className="text-[10px] text-cozy-dark/50 font-bold mb-1">{item.date}</p>
            <p className="text-sm text-cozy-dark leading-relaxed">{item.text}</p>
          </div>
        ))}
        {items.length === 0 && (
          <div className="text-center py-4 text-cozy-dark/40 text-sm">
            Nenhuma {tab === 'messages' ? 'mensagem' : 'conselho'} ainda 💚
          </div>
        )}
      </div>
    </div>
  );
}
