import { ChatRepository } from "../repositories/chatRepository.js";

export const chatService = {
  async sendMessage(messageData) {
    if (!messageData.remetenteId || !messageData.destinatarioId || !messageData.conteudo) {
      throw new Error("Remetente, destinatário e conteúdo são obrigatórios.");
    }

    // Garantir que IDs sejam números (schema.prisma usa Int)
    const data = {
      remetenteId: Number(messageData.remetenteId),
      destinatarioId: Number(messageData.destinatarioId),
      conteudo: messageData.conteudo,
    };

    const message = await ChatRepository.createMessage(data);
    return message;
  },

  async getMessagesBetween(user1Id, user2Id) {
    if (!user1Id || !user2Id) {
      throw new Error("IDs dos usuários são obrigatórios.");
    }

    const messages = await ChatRepository.findMessagesBetween(
      Number(user1Id),
      Number(user2Id)
    );

    return messages;
  },
};


