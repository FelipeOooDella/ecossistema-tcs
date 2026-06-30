// src/services/adviceService.ts
// Nota: Este serviço usa Prisma e deve ser chamado apenas em Server Components ou API Routes

export async function validateAdviceRequest(userId: string): Promise<{ canRequest: boolean; hoursRemaining?: number }> {
  // Em produção, substituir pela chamada real ao Prisma:
  // const { prisma } = await import('@/lib/prisma');
  // const lastRequest = await prisma.adviceRequest.findFirst({ ... });

  // Mock de validação
  const lastRequestDate = null; // Buscar do banco em produção

  if (lastRequestDate) {
    const diff = (Date.now() - new Date(lastRequestDate).getTime()) / (1000 * 60 * 60);
    if (diff < 48) {
      return { canRequest: false, hoursRemaining: Math.ceil(48 - diff) };
    }
  }

  return { canRequest: true };
}

export async function createAdviceRequest(userId: string, content: string) {
  if (content.length > 700) {
    throw new Error('Conteúdo excede o limite de 700 caracteres.');
  }

  const validation = await validateAdviceRequest(userId);
  if (!validation.canRequest) {
    throw new Error(`Você precisa aguardar ${validation.hoursRemaining}h para pedir um novo conselho.`);
  }

  // Em produção:
  // return await prisma.adviceRequest.create({ data: { authorId: userId, content } });
  return { id: crypto.randomUUID(), authorId: userId, content, createdAt: new Date() };
}

export async function createAdviceResponse(userId: string, requestId: string, content: string) {
  // Em produção, validar o limite de 5 respostas por dia:
  // const today = new Date(); today.setHours(0,0,0,0);
  // const count = await prisma.adviceResponse.count({ where: { authorId: userId, createdAt: { gte: today } } });
  // if (count >= 5) throw new Error('Limite de 5 conselhos por dia atingido.');

  return { id: crypto.randomUUID(), authorId: userId, requestId, content, createdAt: new Date() };
}
