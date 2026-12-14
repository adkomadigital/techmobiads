import { Sequelize } from "sequelize";
import { initializeContactLeadModel } from "@/src/server/models/contact.model";
import { initializeAdminUserModel } from "@/src/server/models/user.model";

const databaseName = process.env.DB_NAME || "techmobiads";
const databaseHost = process.env.DB_HOST || "localhost";

const isLocalDatabaseHost = ["localhost", "127.0.0.1", "::1"].includes(
  databaseHost.toLowerCase()
);

const connectionConfig = {
  dialect: "mysql" as const,
  host: databaseHost,
  port: Number(process.env.DB_PORT || 3306),
  username: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "",
  dialectOptions:
    process.env.NODE_ENV !== "production" && isLocalDatabaseHost
      ? { allowPublicKeyRetrieval: true }
      : {},
  logging: false,
};

const globalForDatabase = globalThis as typeof globalThis & {
  techmobiadsSequelize?: Sequelize;
  techmobiadsSchemaReady?: Promise<void>;
};

async function ensureDatabaseExists() {
  const bootstrap = new Sequelize(connectionConfig);

  try {
    await bootstrap.authenticate();
    await bootstrap.getQueryInterface().createDatabase(databaseName, {
      charset: "utf8mb4",
      collate: "utf8mb4_unicode_ci",
    });
  } catch (error) {
    const databaseError = error as { original?: { code?: string } };
    if (databaseError.original?.code !== "ER_DB_CREATE_EXISTS") throw error;
  } finally {
    await bootstrap.close();
  }
}

export async function testDatabaseConnection() {
  const connection = new Sequelize(connectionConfig);

  try {
    await connection.authenticate();
  } finally {
    await connection.close();
  }
}

export async function getDatabase() {
  if (!globalForDatabase.techmobiadsSequelize) {
    await ensureDatabaseExists();
    globalForDatabase.techmobiadsSequelize = new Sequelize({
      ...connectionConfig,
      database: databaseName,
      pool: {
        max: Number(process.env.DB_CONNECTION_LIMIT || 10),
        min: 0,
        acquire: 30000,
        idle: 10000,
      },
    });
  }

  if (!globalForDatabase.techmobiadsSchemaReady) {
    globalForDatabase.techmobiadsSchemaReady = initializeSchema(
      globalForDatabase.techmobiadsSequelize
    );
  }

  await globalForDatabase.techmobiadsSchemaReady;
  const sequelize = globalForDatabase.techmobiadsSequelize;
  if (!sequelize) {
    throw new Error("Database connection was not initialized.");
  }

  initializeAdminUserModel(sequelize);
  initializeContactLeadModel(sequelize);
  return sequelize;
}

async function initializeSchema(sequelize: Sequelize) {
  initializeAdminUserModel(sequelize);
  initializeContactLeadModel(sequelize);
  await sequelize.authenticate();
  await sequelize.sync();
}