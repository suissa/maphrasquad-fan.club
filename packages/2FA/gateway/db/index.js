const { createSqliteStore } = require('./sqlite');
const { createPostgresStore } = require('./postgres');
const { createMemoryStore } = require('./memory');

function resolveDatabaseConfig(options = {}) {
  const envDriver = process.env.DATABASE_DRIVER?.toLowerCase();
  const envUrl = process.env.DATABASE_URL;

  let driver = options.driver || envDriver;

  if (!driver) {
    if (envUrl?.startsWith('postgres://') || envUrl?.startsWith('postgresql://')) {
      driver = 'postgres';
    } else {
      driver = 'sqlite';
    }
  }

  return {
    driver: driver.toLowerCase(),
    sqlite: {
      filename: options.sqlite?.filename || process.env.SQLITE_FILE || '.runtime/chappiepass.db',
      ...options.sqlite,
    },
    postgres: {
      connectionString: options.postgres?.connectionString || envUrl,
      ...options.postgres,
    },
  };
}

async function createDatabaseStore(options = {}) {
  const config = resolveDatabaseConfig(options);

  if (config.driver === 'postgres' || config.driver === 'postgresql') {
    const store = createPostgresStore(config.postgres);
    await store.init?.();
    return store;
  }

  if (config.driver === 'memory') {
    return createMemoryStore(options);
  }

  // Default: sqlite
  return createSqliteStore(config.sqlite);
}

module.exports = {
  createDatabaseStore,
  createSqliteStore,
  createPostgresStore,
  createMemoryStore,
  resolveDatabaseConfig,
};
