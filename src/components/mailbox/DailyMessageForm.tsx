'use client'
import { useState } from 'react';

interface DailyMessageFormProps {
  canSend: boolean;
  onSent: () => void;
}

type Step = 'write' | 'review' | 'sent';

export default function DailyMessageForm({ canSend, onSent }: DailyMessageFormProps) {
  const [mode, setMode] = useState<'write' | 'receive' | null>(null);
  const [text, setText] = useState('');
  const [step, setStep] = useState<Step>('write');
  const maxChars = 500;

  const handleSend = () => {
    onSent();
    setStep('sent');
  };

  if (!mode) {
    return (
      <div className="space-y-3">
        <h3 className="font-extrabold text-cozy-dark text-center">📨 Mensagem do Dia</h3>
        <div className="flex gap-3">
          <button
            onClick={() => setMode('write')}
            disabled={!canSend}
            className="flex-1 bg-cozy-card text-cozy-dark rounded-xl p-3 font-bold text-sm hover:bg-cozy-dark hover:text-white transition-all disabled:opacity-40 disabled:cursor-not-allowed"
          >
            ✍️ Escrever
            {!canSend && <div className="text-[10px] opacity-70 mt-1">Já enviou hoje</div>}
          </button>
          <button
            onClick={() => setMode('receive')}
            className="flex-1 bg-cozy-card text-cozy-dark rounded-xl p-3 font-bold text-sm hover:bg-cozy-dark hover:text-white transition-all"
          >
            📩 Receber
          </button>
        </div>
      </div>
    );
  }

  if (mode === 'receive') {
    return (
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <button onClick={() => setMode(null)} className="text-cozy-dark/60 hover:text-cozy-dark">‹</button>
          <h3 className="font-extrabold text-cozy-dark">📩 Mensagem Recebida</h3>
        </div>
        <div className="bg-cozy-bg rounded-xl p-4 border-2 border-cozy-card space-y-2">
          <p className="text-xs text-cozy-dark/50 font-semibold">Hoje, 09:42</p>
          <p className="text-sm text-cozy-dark font-semibold leading-relaxed">
            &quot;Cada dia é uma nova chance de ser a melhor versão de você. Continue firme, você está fazendo um trabalho incrível! 🌟&quot;
          </p>
        </div>
        <p className="text-xs text-center text-cozy-dark/50">Sem limite de mensagens para receber 💚</p>
      </div>
    );
  }

  if (step === 'sent') {
    return (
      <div className="text-center space-y-2 py-4">
        <div className="text-4xl">🕊️</div>
        <p className="font-extrabold text-cozy-dark">Mensagem enviada!</p>
        <p className="text-xs text-cozy-dark/60">Você ganhou 1 essência da vida 🌟</p>
        <button onClick={() => { setMode(null); setStep('write'); setText(''); }} className="text-cozy-dark/60 text-xs underline mt-2">Voltar</button>
      </div>
    );
  }

  if (step === 'review') {
    return (
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <button onClick={() => setStep('write')} className="text-cozy-dark/60 hover:text-cozy-dark">‹</button>
          <h3 className="font-extrabold text-cozy-dark">Revisar Mensagem</h3>
        </div>
        <div className="bg-cozy-bg rounded-xl p-4 border-2 border-cozy-card">
          <p className="text-sm text-cozy-dark leading-relaxed">&quot;{text}&quot;</p>
        </div>
        <p className="text-xs text-cozy-dark/60 text-center">Essa mensagem irá para um colaborador aleatório de forma anônima.</p>
        <div className="flex gap-2">
          <button onClick={() => setStep('write')} className="flex-1 bg-white border-2 border-cozy-card text-cozy-dark rounded-xl py-2 font-bold text-sm hover:bg-cozy-card transition-all">
            Editar
          </button>
          <button onClick={handleSend} className="flex-1 bg-cozy-dark text-white rounded-xl py-2 font-bold text-sm hover:bg-cozy-dark/80 transition-all">
            Confirmar Envio 🕊️
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2">
        <button onClick={() => setMode(null)} className="text-cozy-dark/60 hover:text-cozy-dark">‹</button>
        <h3 className="font-extrabold text-cozy-dark">✍️ Escrever Mensagem</h3>
      </div>
      <textarea
        className="w-full bg-cozy-bg/50 border-2 border-cozy-card rounded-xl p-3 text-sm focus:outline-none focus:border-cozy-dark resize-none"
        rows={5}
        placeholder="Escreva algo que ilumine o dia de alguém... 💚"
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
          disabled={text.trim().length < 10}
          className="bg-cozy-dark text-white px-5 py-2 rounded-full font-bold text-sm hover:bg-cozy-dark/80 transition-all disabled:opacity-40 disabled:cursor-not-allowed"
        >
          Revisar & Enviar
        </button>
      </div>
    </div>
  );
}
