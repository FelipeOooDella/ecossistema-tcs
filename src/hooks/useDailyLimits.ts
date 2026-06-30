'use client'
import { useState, useEffect } from 'react';

interface DailyLimits {
  canSendMessage: boolean;
  canRequestAdvice: boolean;
  advicesGivenToday: number;
  canGiveAdvice: boolean;
  resetMessageTimer: () => void;
  resetAdviceTimer: () => void;
  incrementAdvicesGiven: () => void;
}

const MAX_ADVICES_PER_DAY = 5;

export function useDailyLimits(): DailyLimits {
  const [canSendMessage, setCanSendMessage] = useState(true);
  const [canRequestAdvice, setCanRequestAdvice] = useState(true);
  const [advicesGivenToday, setAdvicesGivenToday] = useState(0);

  useEffect(() => {
    const today = new Date().toDateString();

    // Checa limite de mensagem do dia
    const lastMessageDate = localStorage.getItem('lastMessageDate');
    if (lastMessageDate === today) {
      setCanSendMessage(false);
    }

    // Checa limite de pedido de conselho (2 dias)
    const lastAdviceRequestDate = localStorage.getItem('lastAdviceRequestDate');
    if (lastAdviceRequestDate) {
      const diff = (Date.now() - new Date(lastAdviceRequestDate).getTime()) / (1000 * 60 * 60 * 24);
      if (diff < 2) {
        setCanRequestAdvice(false);
      }
    }

    // Checa conselhos dados hoje
    const advicesDate = localStorage.getItem('advicesGivenDate');
    const advicesCount = parseInt(localStorage.getItem('advicesGivenCount') || '0');
    if (advicesDate === today) {
      setAdvicesGivenToday(advicesCount);
    } else {
      localStorage.setItem('advicesGivenDate', today);
      localStorage.setItem('advicesGivenCount', '0');
      setAdvicesGivenToday(0);
    }
  }, []);

  const resetMessageTimer = () => {
    const today = new Date().toDateString();
    localStorage.setItem('lastMessageDate', today);
    setCanSendMessage(false);
  };

  const resetAdviceTimer = () => {
    localStorage.setItem('lastAdviceRequestDate', new Date().toISOString());
    setCanRequestAdvice(false);
  };

  const incrementAdvicesGiven = () => {
    const newCount = advicesGivenToday + 1;
    setAdvicesGivenToday(newCount);
    localStorage.setItem('advicesGivenCount', newCount.toString());
  };

  return {
    canSendMessage,
    canRequestAdvice,
    advicesGivenToday,
    canGiveAdvice: advicesGivenToday < MAX_ADVICES_PER_DAY,
    resetMessageTimer,
    resetAdviceTimer,
    incrementAdvicesGiven,
  };
}
