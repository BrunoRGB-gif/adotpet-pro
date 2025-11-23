import prisma from "../config/prismaClient.js";

export const ChatRepository = {
  async createMessage(data) {
    return await prisma.mensagem.create({ data });
  },

  async findMessagesBetween(user1, user2) {
    return await prisma.mensagem.findMany({
      where: {
        OR: [
          { remetenteId: Number(user1), destinatarioId: Number(user2) },
          { remetenteId: Number(user2), destinatarioId: Number(user1) },
        ],
      },
      orderBy: { data: "asc" },
    });
  },
};

