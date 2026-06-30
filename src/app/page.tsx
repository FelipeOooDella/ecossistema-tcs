'use client'
import { useState } from 'react';
import MenuTab from '@/components/tabs/MenuTab';
import CommunitiesTab from '@/components/tabs/CommunitiesTab';
import MailboxTab from '@/components/tabs/MailboxTab';
import GardenTab from '@/components/tabs/GardenTab';

export default function Home() {
  const [activeTab, setActiveTab] = useState('menu');

  return (
    <div className="min-h-screen bg-cozy-bg text-cozy-dark font-cozy p-4">
      <main className="max-w-md mx-auto bg-white/40 backdrop-blur-md rounded-3xl shadow-xl overflow-hidden min-h-[90vh] flex flex-col relative border-4 border-cozy-card">
        
        <div className="flex-1 overflow-y-auto p-4 pb-24 scrollbar-hide">
          {activeTab === 'menu' && <MenuTab />}
          {activeTab === 'communities' && <CommunitiesTab />}
          {activeTab === 'mailbox' && <MailboxTab />}
          {activeTab === 'garden' && <GardenTab />}
        </div>

        {/* Navegação Inferior */}
        <nav className="absolute bottom-0 w-full bg-cozy-card border-t-2 border-cozy-dark/20 flex justify-around py-3 rounded-b-2xl shadow-lg">
          {[
            { key: 'menu', icon: '👤', label: 'Perfil' },
            { key: 'communities', icon: '🌿', label: 'Comunidades' },
            { key: 'mailbox', icon: '✉️', label: 'Correio' },
            { key: 'garden', icon: '🌱', label: 'Jardim' },
          ].map(({ key, icon, label }) => (
            <button
              key={key}
              onClick={() => setActiveTab(key)}
              className={`flex flex-col items-center gap-1 px-3 py-1 rounded-xl transition-all ${
                activeTab === key
                  ? 'bg-cozy-dark text-white scale-105 shadow-md'
                  : 'text-cozy-dark/70 hover:text-cozy-dark'
              }`}
            >
              <span className="text-xl">{icon}</span>
              <span className="text-[10px] font-bold">{label}</span>
            </button>
          ))}
        </nav>
      </main>
    </div>
  );
}
