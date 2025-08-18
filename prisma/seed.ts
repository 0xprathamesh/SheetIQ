import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const plans = [
    { id: "free", name: "Free", dailyPageLimit: 5, monthlyPageLimit: null },
    {
      id: "newbie",
      name: "Newbie",
      dailyPageLimit: null,
      monthlyPageLimit: 500,
    },
    {
      id: "professional",
      name: "Professional",
      dailyPageLimit: null,
      monthlyPageLimit: 1000,
    },
    {
      id: "business",
      name: "Business",
      dailyPageLimit: null,
      monthlyPageLimit: 5000,
    },
  ];

  for (const p of plans) {
    await prisma.plan.upsert({
      where: { id: p.id },
      create: p as any,
      update: {
        name: p.name,
        dailyPageLimit: p.dailyPageLimit as any,
        monthlyPageLimit: p.monthlyPageLimit as any,
      },
    });
  }
  console.log("Seeded plans");
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
