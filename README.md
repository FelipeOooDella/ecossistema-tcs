# 🌿 Ecossistema TCS

Aplicação de bem-estar e comunidade para colaboradores TCS. Desenvolvida com **Next.js 14**, **TypeScript**, **Tailwind CSS** e **Prisma**.

---

## 🚀 Como rodar

### 1. Instale as dependências
```bash
npm install
```

### 2. Configure o banco de dados
```bash
# Crie o arquivo .env na raiz do projeto
echo 'DATABASE_URL="file:./dev.db"' > .env

# Gere o cliente Prisma e rode as migrations
npx prisma migrate dev --name init
```

### 3. Rode o servidor de desenvolvimento
```bash
npm run dev
```

Acesse: [http://localhost:3000](http://localhost:3000)

---

## 📁 Estrutura do Projeto

```
src/
├── app/
│   ├── page.tsx              # Página principal com navegação por abas
│   ├── layout.tsx            # Layout global
│   └── globals.css           # Estilos globais + fonte Nunito
├── components/
│   ├── tabs/
│   │   ├── MenuTab.tsx       # Aba Perfil + Mural TCS
│   │   ├── CommunitiesTab.tsx# Aba Comunidades com paginação
│   │   ├── MailboxTab.tsx    # Aba Correio TCS
│   │   └── GardenTab.tsx     # Aba Jardim TCS
│   ├── dashboard/
│   │   ├── ProfilePanel.tsx  # Painel de perfil do colaborador
│   │   └── NewsBoard.tsx     # Mural de campanhas e novidades
│   ├── communities/
│   │   ├── CommunityTopic.tsx# Tópico com balões carrossel
│   │   └── PaginationBar.tsx # Barra de paginação
│   ├── mailbox/
│   │   ├── DailyMessageForm.tsx # Formulário mensagem do dia
│   │   ├── AdviceBoard.tsx   # Pedir/dar conselhos
│   │   └── Inbox.tsx         # Caixa de entrada
│   ├── garden/
│   │   ├── EssenceSphere.tsx # Esfera animada de essência
│   │   └── ScenarioRender.tsx# Renderização do cenário por nível
│   └── ui/
│       └── FloatingBalloon.tsx # Componente base dos balões
├── hooks/
│   └── useDailyLimits.ts     # Controle de limites diários
└── services/
    └── adviceService.ts      # Lógica de negócio dos conselhos
```

---

## ✨ Funcionalidades

### 👤 Perfil (Menu)
- Painel com nome, idade, símbolo de gênero, tempo ativo
- Contadores de mensagens enviadas e conselhos dados
- Quantidade de moedas (essências da vida)
- Avaliação em estrelas (1 a 5)
- Mural TCS com **Campanhas** e **Novidades** em carrossel de balões

### 🌿 Comunidades
- 6 páginas de tópicos com 2 tópicos por página
- Cada tópico exibe comunidades em carrossel de balões flutuantes
- Navegação com flechas e barra de paginação numerada

### ✉️ Correio TCS
- **Mensagem do Dia:** escrever (limite 500 chars, 1/dia) ou receber
- **Conselhos:** pedir (limite 700 chars, 1 a cada 2 dias) ou dar (máx 5/dia)
- Revisão obrigatória antes de enviar
- Caixa de entrada separada por Mensagens e Conselhos

### 🌱 Jardim TCS
- Esfera SVG animada que enche com essências transferidas
- A cada 200 essências, o cenário evolui (6 fases: Terra → Floresta Encantada)
- Visor com saldo de moedas e quantidade a transferir
- Histórico de como ganhar essências

---

## 🎨 Design System

| Token | Valor | Uso |
|---|---|---|
| `cozy-bg` | `#Edf3e8` | Fundo principal |
| `cozy-card` | `#C5D8A4` | Balões e cards |
| `cozy-dark` | `#5B7043` | Textos e botões ativos |
| `cozy-accent` | `#F2D06B` | Moedas e destaques |
| `cozy-brown` | `#A68A68` | Detalhes e seções secundárias |

Fonte: **Nunito** (Google Fonts) — arredondada e amigável.

---

## 🗄️ Banco de Dados (Prisma + SQLite)

Modelos: `User`, `MessageOfDay`, `AdviceRequest`, `AdviceResponse`, `GardenProgress`

> Os dados do frontend usam **mock data** por padrão. Para conectar ao banco real, implemente as API Routes em `src/app/api/` e substitua os mocks pelos fetches correspondentes.

---

## 📦 Para subir no GitHub

```bash
git init
git add .
git commit -m "feat: Ecossistema TCS - versão inicial"
git branch -M main
git remote add origin https://github.com/seu-usuario/ecossistema-tcs.git
git push -u origin main
```
