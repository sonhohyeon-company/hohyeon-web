import mysql, { type Pool, type PoolConnection } from "mysql2/promise";

declare global {
  var __hohyeonDbPool: Pool | undefined;
}

function required(name: string) {
  const value = process.env[name]?.trim();
  if (!value) throw new Error(`${name} 환경변수가 필요합니다.`);
  return value;
}

function createPool() {
  return mysql.createPool({
    host: required("DATABASE_HOST"),
    port: Number(process.env.DATABASE_PORT ?? 3306),
    database: required("DATABASE_NAME"),
    user: required("DATABASE_USER"),
    password: required("DATABASE_PASSWORD"),
    waitForConnections: true,
    connectionLimit: 10,
    maxIdle: 5,
    idleTimeout: 60_000,
    enableKeepAlive: true,
    charset: "utf8mb4",
    timezone: "Z",
    multipleStatements: false,
  });
}

export function db() {
  if (!globalThis.__hohyeonDbPool) globalThis.__hohyeonDbPool = createPool();
  return globalThis.__hohyeonDbPool;
}

export async function transaction<T>(work: (connection: PoolConnection) => Promise<T>) {
  const connection = await db().getConnection();
  try {
    await connection.beginTransaction();
    const result = await work(connection);
    await connection.commit();
    return result;
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }
}
