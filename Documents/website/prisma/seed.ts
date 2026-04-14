import { hash } from "bcryptjs";
import { PrismaClient } from "@prisma/client";
import { services } from "../lib/constants";

const prisma = new PrismaClient();

async function main() {
  const adminEmail = process.env.ADMIN_EMAIL ?? "admin@africleaning.co.ke";
  const adminPassword = process.env.ADMIN_PASSWORD ?? "ChangeMe123!";

  const hashedPassword = await hash(adminPassword, 12);

  await prisma.user.upsert({
    where: { email: adminEmail },
    update: {
      password: hashedPassword,
      role: "ADMIN",
      name: "Africleaning Admin"
    },
    create: {
      email: adminEmail,
      password: hashedPassword,
      role: "ADMIN",
      name: "Africleaning Admin"
    }
  });

  for (const service of services) {
    await prisma.service.upsert({
      where: { slug: service.slug },
      update: {
        name: service.title,
        description: service.description,
        icon: service.icon
      },
      create: {
        name: service.title,
        slug: service.slug,
        description: service.description,
        icon: service.icon
      }
    });
  }
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
