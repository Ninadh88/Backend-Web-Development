const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

async function main() {
  const user = await prisma.user.upsert({
    where: { email: 'author@example.com' },
    update: {},
    create: {
      name: 'Community Author',
      email: 'author@example.com',
    },
  });

  const posts = [
    {
      title: 'First post',
      body: 'The contract survives storage changes.',
    },
    {
      title: 'Second post',
      body: 'Migrations record database design.',
    },
  ];

  for (const post of posts) {
    const existingPost = await prisma.post.findFirst({
      where: {
        title: post.title,
        authorId: user.id,
      },
    });

    if (!existingPost) {
      await prisma.post.create({
        data: {
          ...post,
          authorId: user.id,
        },
      });
    }
  }

  console.log('Database seeded successfully.');
}

main()
  .catch((error) => {
    console.error('Seed failed:', error.message);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });