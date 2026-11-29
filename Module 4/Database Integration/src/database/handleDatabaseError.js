function handleDatabaseError(error) {
  if (error.code === 'P2002') {
    const safeError = new Error('A record with this information already exists');
    safeError.statusCode = 409;
    throw safeError;
  }

  if (error.code === 'P2003') {
    const safeError = new Error('Related record does not exist or cannot be deleted');
    safeError.statusCode = 409;
    throw safeError;
  }

  if (error.code === 'P2025') {
    const safeError = new Error('Record not found');
    safeError.statusCode = 404;
    throw safeError;
  }

  throw error;
}

module.exports = handleDatabaseError;