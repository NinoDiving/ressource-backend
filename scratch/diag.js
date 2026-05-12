const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function checkDB() {
  console.log('--- DB DIAGNOSTIC ---');
  
  const users = await prisma.user.findMany({ include: { role: true } });
  console.log(`Total Users: ${users.length}`);
  users.forEach(u => console.log(`- ${u.mail} | Role: ${u.role?.name} | Active: ${u.isActive}`));

  const allResources = await prisma.resource.findMany();
  console.log(`\nTotal Resources: ${allResources.length}`);
  
  const pending = await prisma.resource.findMany({
    where: { isDrafted: false, isSuspended: true }
  });
  console.log(`Pending Resources (isDrafted:false, isSuspended:true): ${pending.length}`);
  pending.forEach(r => console.log(`- ${r.title}`));

  await prisma.$disconnect();
}

checkDB();
