import { Sequelize } from "sequelize";
import {
  ContactLead,
  initializeContactLeadModel,
} from "@/src/server/models/contact.model";


import {
  AdminUser,
  initializeAdminUserModel,
} from "@/src/server/models/user.model";


import {
  initializeSiteSettingModel,
  SiteSetting,
} from "@/src/server/models/site-setting.model";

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
  techmobiadsDatabaseReady?: Promise<Sequelize>;
  techmobiadsSiteSettingsReady?: Promise<void>;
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
  let databaseReady = globalForDatabase.techmobiadsDatabaseReady;
  if (!databaseReady) {
    databaseReady = initializeDatabase();
    globalForDatabase.techmobiadsDatabaseReady = databaseReady;
  }

  let sequelize: Sequelize;
  try {
    sequelize = await databaseReady;
  } catch (error) {
    if (globalForDatabase.techmobiadsDatabaseReady === databaseReady) {
      globalForDatabase.techmobiadsDatabaseReady = undefined;
    }
    throw error;
  }

  initializeAdminUserModel(sequelize);
  initializeContactLeadModel(sequelize);
  initializeSiteSettingModel(sequelize);

  let siteSettingsReady = globalForDatabase.techmobiadsSiteSettingsReady;
  if (!siteSettingsReady) {
    siteSettingsReady = SiteSetting.sync().then(() => undefined);
    globalForDatabase.techmobiadsSiteSettingsReady = siteSettingsReady;
  }
  try {
    await siteSettingsReady;
  } catch (error) {
    if (globalForDatabase.techmobiadsSiteSettingsReady === siteSettingsReady) {
      globalForDatabase.techmobiadsSiteSettingsReady = undefined;
    }
    throw error;
  }

  return sequelize;
}

async function initializeDatabase() {
  await ensureDatabaseExists();
  const sequelize =
    globalForDatabase.techmobiadsSequelize ||
    new Sequelize({
      ...connectionConfig,
      database: databaseName,
      pool: {
        max: Number(process.env.DB_CONNECTION_LIMIT || 10),
        min: 0,
        acquire: 30000,
        idle: 10000,
      },
    });

  globalForDatabase.techmobiadsSequelize = sequelize;
  initializeAdminUserModel(sequelize);
  initializeContactLeadModel(sequelize);
  initializeSiteSettingModel(sequelize);

  try {
    await sequelize.authenticate();
    await Promise.all([
      AdminUser.sync(),
      ContactLead.sync(),
      SiteSetting.sync(),
    ]);
    globalForDatabase.techmobiadsSiteSettingsReady = Promise.resolve();
    return sequelize;
  } catch (error) {
    if (globalForDatabase.techmobiadsSequelize === sequelize) {
      globalForDatabase.techmobiadsSequelize = undefined;
    }
    try {
      await sequelize.close();
    } catch (closeError) {
      console.error("Unable to close database after initialization failed", closeError);
    }
    throw error;
  }
}