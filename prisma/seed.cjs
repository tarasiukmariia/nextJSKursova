/* eslint-disable @typescript-eslint/no-require-imports */
const { PrismaClient } = require("@prisma/client");   // <-- стандартний імпорт
const bcrypt = require("bcryptjs");
const prisma = new PrismaClient();

async function main() {
  const email = "admin@cosmetology.local";
  const passwordHash = bcrypt.hashSync("Admin123!", 10);
  await prisma.user.upsert({
    where: { email },
    update: {},
    create: { email, name: "Косметолог", passwordHash, role: "ADMIN" },
  });
  console.log("Seed done →", email);
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(async () => { await prisma.$disconnect(); });
