const prisma = require('../database/prisma');
const handleDatabaseError = require('../database/handleDatabaseError');

async function execute(operation) {
  try {
    return await operation();
  } catch (error) {
    handleDatabaseError(error);
  }
}

async function findAll() {
  return execute(() => prisma.post.findMany());
}

async function findById(id) {
  return execute(() =>
    prisma.post.findUnique({
      where: { id: Number(id) },
    })
  );
}

async function create(fields) {
  return execute(() =>
    prisma.post.create({
      data: {
        title: fields.title,
        body: fields.body || '',
        authorId: fields.authorId,
      },
    })
  );
}

async function update(id, patch) {
  return execute(async () => {
    const result = await prisma.post.updateMany({
      where: { id: Number(id) },
      data: {
        ...(patch.title !== undefined && { title: patch.title }),
        ...(patch.body !== undefined && { body: patch.body }),
      },
    });

    if (result.count === 0) return null;

    return prisma.post.findUnique({
      where: { id: Number(id) },
    });
  });
}

async function remove(id) {
  return execute(async () => {
    const result = await prisma.post.deleteMany({
      where: { id: Number(id) },
    });

    return result.count > 0;
  });
}

module.exports = {
  findAll,
  findById,
  create,
  update,
  remove,
};