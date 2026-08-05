import "dotenv/config";
import bcrypt from "bcryptjs";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import { PrismaClient } from "../src/generated/prisma/client";

const adapter = new PrismaBetterSqlite3({
  url: process.env.DATABASE_URL ?? "file:./dev.db",
});
const prisma = new PrismaClient({ adapter });

async function main() {
  const email = "demo@bugtrace.app";
  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    console.log("Compte démo déjà présent:", email);
    return;
  }

  const passwordHash = await bcrypt.hash("demo1234", 10);
  const user = await prisma.user.create({
    data: {
      name: "Alex Demo",
      email,
      passwordHash,
    },
  });

  const workspace = await prisma.workspace.create({
    data: {
      name: "Demo Product",
      slug: "demo-product",
    },
  });

  await prisma.workspaceMember.create({
    data: {
      userId: user.id,
      workspaceId: workspace.id,
      role: "OWNER",
    },
  });

  const project = await prisma.project.create({
    data: {
      name: "Application web",
      key: "APP",
      description: "Produit principal de la démo BugTrace.",
      workspaceId: workspace.id,
    },
  });

  await prisma.bug.createMany({
    data: [
      {
        number: 1,
        title: "Crash au checkout mobile",
        description: "Sur iOS Safari, le bouton payer provoque un écran blanc.",
        priority: "CRITICAL",
        status: "OPEN",
        projectId: project.id,
        reporterId: user.id,
      },
      {
        number: 2,
        title: "Filtre de recherche hors sync",
        description: "Les résultats ne se mettent pas à jour après reset.",
        priority: "HIGH",
        status: "IN_PROGRESS",
        projectId: project.id,
        reporterId: user.id,
      },
      {
        number: 3,
        title: "Email de reset trop lent",
        description: "Délai > 2 minutes observé en staging.",
        priority: "MEDIUM",
        status: "OPEN",
        projectId: project.id,
        reporterId: user.id,
      },
    ],
  });

  console.log("Seed OK — demo@bugtrace.app / demo1234");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
