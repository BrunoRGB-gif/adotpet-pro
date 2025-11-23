// repositories/userRepository.js
import prisma from "../config/prismaClient.js";

export const UserRepository = {
  async createUser(data) {
    return await prisma.user.create({ data });
  },

  async findByEmail(email) {
    return await prisma.user.findUnique({
      where: { email },
    });
  },

  async findById(id) {
    return await prisma.user.findUnique({
      where: { id: Number(id) },
    });
  },

  async findAll() {
    return await prisma.user.findMany();
  },

  async updateUser(id, data) {
    return await prisma.user.update({
      where: { id: Number(id) },
      data,
    });
  },

  async deleteUser(id) {
    return await prisma.user.delete({
      where: { id: Number(id) },
    });
  },
};

