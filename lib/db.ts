import mysql, { type Pool } from "mysql2/promise";

let pool: Pool | null = null;

export function isDatabaseConfigured(): boolean {
  return Boolean(
    process.env.DB_HOST &&
      process.env.DB_USER &&
      process.env.DB_NAME
  );
}

export function getDbPool(): Pool {
  if (!pool) {
    pool = mysql.createPool({
      host: process.env.DB_HOST || "localhost",
      port: Number(process.env.DB_PORT || 3306),
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD || "",
      database: process.env.DB_NAME,
      waitForConnections: true,
      connectionLimit: 5,
      queueLimit: 0,
    });
  }
  return pool;
}

export async function saveContactEnquiry(data: {
  name: string;
  phone: string;
  email: string;
  services: string;
  message: string;
}): Promise<void> {
  const db = getDbPool();
  await db.execute(
    "INSERT INTO `contact` (`name`, `phone`, `email`, `services`, `message`, `date`) VALUES (?, ?, ?, ?, ?, NOW())",
    [data.name, data.phone, data.email, data.services, data.message]
  );
}
