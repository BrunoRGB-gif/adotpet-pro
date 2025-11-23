import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export default prisma; // agora você pode fazer import prisma from ...
