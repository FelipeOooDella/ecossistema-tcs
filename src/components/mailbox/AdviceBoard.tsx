'use client'
import { useState } from 'react';

interface AdviceBoardProps {
  canRequest: boolean;
  advicesGivenToday: number;
  canGiveAdvice: boolean;
  onRequested: () => void;
  onGiven: () => void;
}

type Mode = null | 'request' | 'give';
type Step = 'write' | 'review' | 'done';

const mockAdviceCards = [
  { id: 1, text: 'Estou passando por um momento difícil no trabalho e não sei como lidar com a pressão do meu time. Qualquer conselho ajuda muito...' },
  { id: 2, text: 'Sinto que não estou evoluindo na carreira. O que vocês fariam para sair dessa estagnação?' },
  { id: 3, text: 'Tenho dificuldade em dizer não para as pessoas e acabo sobrecarregado. Como vocês lidam com isso?' },
];

export default function AdviceBoard({ canRequest, advicesGivenToday, canGiveAdvice, onRequested, onGiven }: AdviceBoardProps) {
  const [mode, setMode] = useState<Mode>(null);
  const [text, setText] = useState('');
  const [step, setStep] = useState<Step>('write');
  const [cardIndex, setCardIndex] = useState(0);
  const [replyText, setReplyText] = useState('');
  const [replySent, setReplySent] = useState(false);
  const maxChars = 700;

  if (!mode) {
    return (
      <div className="space-y-3">
        <h3 className="font-extrabold text-cozy-dark text-center">💬 Conselhos</h3>
        <div className="flex gap-3">
          <button
            onClick={() => setMode('request')}
            disabled={!canRequest}
            className="flex-1 bg-cozy-card text-cozy-dark rounded-xl p-3 font-bold text-sm hover:bg-cozy-dark hover:text-white transition-all disabled:opacity-40 disabled:cursor-not-allowed"
          >
            🙋 Pedir Conselho
            {!canRequest && <div className="text-[10px] opacity-70 mt-1">Aguarde 2 dias</div>}
          </button>
          <button
            onClick={() => setMode('give')}
            disabled={!canGiveAdvice}
            className="flex-1 bg-cozy-card text-cozy-dark rounded-xl p-3 font-bold text-sm hover:bg-cozy-dark hover:text-white transition-all disabled:opacity-40 disabled:cursor-not-allowed"
          >
            🤝 Dar Conselho
            {!canGiveAdvice
              ? <div className="text-[10px] opacity-70 mt-1">Limite do dia</div>
              : <div className="text-[10px] opacity-70 mt-1">{advicesGivenToday}/5 hoje</div>
            }
          </button>
        </div>
      </div>
    );
  }

  // PEDIR CONSELHO
  if (mode === 'request') {
    if (step === 'done') {
      return (
        <div className="text-center space-y-2 py-4">
          <div className="text-4xl">📬</div>
          <p className="font-extrabold text-cozy-dark">Pedido enviado!</p>
          <p className="text-xs text-cozy-dark/60">Você receberá respostas em breve 💚</p>
          <button onClick={() => { setMode(null); setStep('write'); setText(''); }} className="text-cozy-dark/60 text-xs underline mt-2">Voltar</button>
        </div>
      );
    }
    if (step === 'review') {
      return (
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <button onClick={() => setStep('write')} className="text-cozy-dark/60">‹</button>
            <h3 className="font-extrabold text-cozy-dark">Revisar Pedido</h3>
          </div>
          <div className="bg-cozy-bg rounded-xl p-4 border-2 border-cozy-card">
            <p className="text-sm text-cozy-dark leading-relaxed">&quot;{text}&quot;</p>
          </div>
          <p className="text-xs text-red-400 text-center font-semibold">⚠️ Você só poderá pedir um novo conselho após 2 dias!</p>
          <div className="flex gap-2">
            <button onClick={() => setStep('write')} className="flex-1 bg-white border-2 border-cozy-card text-cozy-dark rounded-xl py-2 font-bold text-sm">Editar</button>
            <button onClick={() => { onRequested(); setStep('done'); }} className="flex-1 bg-cozy-dark text-white rounded-xl py-2 font-bold text-sm">Confirmar 📬</button>
          </div>
        </div>
      );
    }
    return (
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <button onClick={() => setMode(null)} className="text-cozy-dark/60">‹</button>
          <h3 className="font-extrabold text-cozy-dark">🙋 Pedir Conselho</h3>
        </div>
        <textarea
          className="w-full bg-cozy-bg/50 border-2 border-cozy-card rounded-xl p-3 text-sm focus:outline-none focus:border-cozy-dark resize-none"
          rows={6}
          placeholder="Como você está se sentindo? Escreva de forma anônima..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          maxLength={maxChars}
        />
        <div className="flex justify-between items-center">
          <span className={`text-xs font-bold ${text.length >= maxChars ? 'text-red-500' : 'text-cozy-dark/60'}`}>
            {text.length} / {maxChars}
          </span>
          <button
            onClick={() => setStep('review')}
            disabled={text.trim().length < 20}
            className="bg-cozy-dark text-white px-5 py-2 rounded-full font-bold text-sm disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Revisar & Enviar
          </button>
        </div>
      </div>
    );
  }

  // DAR CONSELHO
  if (mode === 'give') {
    if (replySent) {
      return (
        <div className="text-center space-y-2 py-4">
          <div className="text-4xl">🤝</div>
          <p className="font-extrabold text-cozy-dark">Conselho enviado!</p>
          <p className="text-xs text-cozy-dark/60">Você ganhou 1 essência da vida 🌟</p>
          <p className="text-xs text-cozy-dark/40">{advicesGivenToday + 1}/5 conselhos hoje</p>
          <button onClick={() => { setMode(null); setReplySent(false); setReplyText(''); }} className="text-cozy-dark/60 text-xs underline mt-2">Voltar</button>
        </div>
      );
    }

    const card = mockAdviceCards[cardIndex % mockAdviceCards.length];
    return (
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <button onClick={() => setMode(null)} className="text-cozy-dark/60">‹</button>
          <h3 className="font-extrabold text-cozy-dark">🤝 Dar Conselho</h3>
          <span className="ml-auto text-xs bg-cozy-accent text-cozy-dark px-2 py-1 rounded-full font-bold">{advicesGivenToday}/5</span>
        </div>

        {/* Card do pedido */}
        <div className="bg-cozy-bg rounded-xl p-4 border-2 border-cozy-card relative">
          <p className="text-sm text-cozy-dark/80 leading-relaxed italic">&quot;{card.text}&quot;</p>
          <button
            onClick={() => setCardIndex((i) => i + 1)}
            className="absolute top-2 right-2 text-cozy-dark/40 hover:text-cozy-dark text-lg"
            title="Pular"
          >
            →
          </button>
        </div>

        <textarea
          className="w-full bg-cozy-bg/50 border-2 border-cozy-card rounded-xl p-3 text-sm focus:outline-none focus:border-cozy-dark resize-none"
          rows={4}
          placeholder="Compartilhe seu conselho com carinho... 💚"
          value={replyText}
          onChange={(e) => setReplyText(e.target.value)}
        />
        <button
          onClick={() => { onGiven(); setReplySent(true); }}
          disabled={replyText.trim().length < 10}
          className="w-full bg-cozy-dark text-white py-2 rounded-xl font-bold text-sm disabled:opacity-40 disabled:cursor-not-allowed"
        >
          Enviar Conselho 🤝
        </button>
      </div>
    );
  }

  return null;
}
