'use client'
import { useState } from 'react';
import DailyMessageForm from '@/components/mailbox/DailyMessageForm';
import AdviceBoard from '@/components/mailbox/AdviceBoard';
import Inbox from '@/components/mailbox/Inbox';
import { useDailyLimits } from '@/hooks/useDailyLimits';

type TopTab = 'messages' | 'advices';

export default function MailboxTab() {
  const [topTab, setTopTab] = useState<TopTab>('messages');
  const {
    canSendMessage,
    canRequestAdvice,
    advicesGivenToday,
    canGiveAdvice,
    resetMessageTimer,
    resetAdviceTimer,
    incrementAdvicesGiven,
  } = useDailyLimits();

  return (
    <div className="space-y-5">
      <h1 className="text-3xl font-extrabold text-center text-cozy-dark tracking-wide pt-1">
        Correio TCS 🕊️
      </h1>

      {/* Toggle superior */}
      <div className="flex bg-cozy-bg rounded-2xl p-1 border-2 border-cozy-card gap-1">
        <button
          onClick={() => setTopTab('messages')}
          className={`flex-1 py-2 rounded-xl font-bold text-sm transition-all ${topTab === 'messages' ? 'bg-cozy-dark text-white shadow-md' : 'text-cozy-dark/70'}`}
        >
          📨 Mensagem do Dia
        </button>
        <button
          onClick={() => setTopTab('advices')}
          className={`flex-1 py-2 rounded-xl font-bold text-sm transition-all ${topTab === 'advices' ? 'bg-cozy-dark text-white shadow-md' : 'text-cozy-dark/70'}`}
        >
          💬 Conselhos
        </button>
      </div>

      {/* Conteúdo do modo selecionado */}
      <div className="bg-white/70 p-4 rounded-2xl border-2 border-cozy-card shadow-sm">
        {topTab === 'messages' ? (
          <DailyMessageForm canSend={canSendMessage} onSent={resetMessageTimer} />
        ) : (
          <AdviceBoard
            canRequest={canRequestAdvice}
            advicesGivenToday={advicesGivenToday}
            canGiveAdvice={canGiveAdvice}
            onRequested={resetAdviceTimer}
            onGiven={incrementAdvicesGiven}
          />
        )}
      </div>

      {/* Caixa de Entrada */}
      <div className="bg-cozy-brown/10 p-4 rounded-2xl border border-cozy-brown/30">
        <Inbox />
      </div>
    </div>
  );
}
