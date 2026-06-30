'use client'
import { useState } from 'react';
import CommunityTopic from '@/components/communities/CommunityTopic';
import PaginationBar from '@/components/communities/PaginationBar';

const allTopics = [
  {
    id: 1,
    title: '🎨 Arte & Criatividade',
    communities: [
      { id: 1, name: 'Desenho & Pintura', emoji: '🖌️', members: 142 },
      { id: 2, name: 'Fotografia', emoji: '📷', members: 89 },
      { id: 3, name: 'Artesanato', emoji: '🧵', members: 67 },
    ],
  },
  {
    id: 2,
    title: '📚 Aprendizado',
    communities: [
      { id: 4, name: 'Clube do Livro', emoji: '📖', members: 201 },
      { id: 5, name: 'Idiomas', emoji: '🌍', members: 155 },
      { id: 6, name: 'Tech & Inovação', emoji: '💻', members: 310 },
    ],
  },
  {
    id: 3,
    title: '🏃 Saúde & Bem-estar',
    communities: [
      { id: 7, name: 'Corrida & Caminhada', emoji: '🏃', members: 178 },
      { id: 8, name: 'Meditação', emoji: '🧘', members: 94 },
      { id: 9, name: 'Nutrição Saudável', emoji: '🥗', members: 120 },
    ],
  },
  {
    id: 4,
    title: '🎮 Entretenimento',
    communities: [
      { id: 10, name: 'Games', emoji: '🎮', members: 265 },
      { id: 11, name: 'Séries & Cinema', emoji: '🎬', members: 189 },
      { id: 12, name: 'Música', emoji: '🎵', members: 143 },
    ],
  },
  {
    id: 5,
    title: '🌱 Sustentabilidade',
    communities: [
      { id: 13, name: 'Meio Ambiente', emoji: '🌎', members: 112 },
      { id: 14, name: 'Pets & Animais', emoji: '🐾', members: 234 },
      { id: 15, name: 'Horta Urbana', emoji: '🌿', members: 78 },
    ],
  },
  {
    id: 6,
    title: '🤝 Social & Voluntariado',
    communities: [
      { id: 16, name: 'Voluntariado', emoji: '❤️', members: 301 },
      { id: 17, name: 'Diversidade', emoji: '🌈', members: 198 },
      { id: 18, name: 'Apoio Mútuo', emoji: '🤗', members: 156 },
    ],
  },
];

const TOPICS_PER_PAGE = 2;
const TOTAL_PAGES = Math.ceil(allTopics.length / TOPICS_PER_PAGE);

export default function CommunitiesTab() {
  const [page, setPage] = useState(1);

  const start = (page - 1) * TOPICS_PER_PAGE;
  const visibleTopics = allTopics.slice(start, start + TOPICS_PER_PAGE);

  return (
    <div className="space-y-4">
      <h1 className="text-3xl font-extrabold text-center text-cozy-dark tracking-wide pt-1">
        🌿 Comunidades
      </h1>
      <p className="text-center text-cozy-dark/60 text-sm font-semibold">
        Encontre sua tribo e participe!
      </p>

      <div className="space-y-3">
        {visibleTopics.map((topic) => (
          <CommunityTopic
            key={topic.id}
            title={topic.title}
            communities={topic.communities}
          />
        ))}
      </div>

      <PaginationBar
        currentPage={page}
        totalPages={TOTAL_PAGES}
        onPageChange={setPage}
      />
    </div>
  );
}
