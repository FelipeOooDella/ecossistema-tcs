'use client'
import ProfilePanel from '@/components/dashboard/ProfilePanel';
import NewsBoard from '@/components/dashboard/NewsBoard';

export default function MenuTab() {
  return (
    <div className="space-y-5">
      <h1 className="text-2xl font-extrabold text-center text-cozy-dark tracking-wide pt-1">
        Olá, colaborador! 🌿
      </h1>
      <ProfilePanel />
      <NewsBoard />
    </div>
  );
}
