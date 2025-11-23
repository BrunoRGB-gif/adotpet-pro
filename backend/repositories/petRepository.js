import prisma from "../config/prismaClient.js";

export const PetRepository = {
  async createPet(data) {
    return await prisma.pet.create({
      data,
      include: {
        dono: {
          select: { id: true, nome: true, telefone: true }
        }
      }
    });
  },

  async findAllPets(filter = {}) {
    return await prisma.pet.findMany({
      where: filter,
      include: {
        dono: {
          select: { id: true, nome: true, telefone: true }
        }
      }
    });
  },

  async findPetById(id) {
    return await prisma.pet.findUnique({
      where: { id: Number(id) },
      include: {
        dono: {
          select: { id: true, nome: true, telefone: true }
        }
      }
    });
  },

  async updatePet(id, data) {
    // garante que o pet existe antes de atualizar
    const pet = await prisma.pet.findUnique({ where: { id: Number(id) } });
    if (!pet) return null;

    return await prisma.pet.update({
      where: { id: Number(id) },
      data,
      include: {
        dono: {
          select: { id: true, nome: true, telefone: true }
        }
      }
    });
  },

  async deletePet(id) {
    // garante que o pet existe antes de deletar
    const pet = await prisma.pet.findUnique({ where: { id: Number(id) } });
    if (!pet) return null;

    return await prisma.pet.delete({
      where: { id: Number(id) }
    });
  },
};



