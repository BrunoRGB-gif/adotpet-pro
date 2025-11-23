import prisma from "./config/prismaClient.js";

async function main() {
  // Apaga primeiro os pets do dono
  await prisma.pet.deleteMany({
    where: { donoId: 1 }
  });

  // Depois apaga o usuário
  await prisma.user.delete({
    where: { id: 1 }
  });

  console.log("Usuário e pets apagados com sucesso!");
}

main()
  .catch(e => console.error(e))
  .finally(() => prisma.$disconnect());



