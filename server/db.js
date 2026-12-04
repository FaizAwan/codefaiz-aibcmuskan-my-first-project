import mysql from 'mysql2/promise';
import dotenv from 'dotenv';
dotenv.config();

// Connection pool: reuses connections and uses prepared statements via .execute()
const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT) || 3306,
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'belle_atelier',
  waitForConnections: true,
  connectionLimit: 10,
  charset: 'utf8mb4',
});

// Quick check so the server can report whether MySQL is reachable
export async function isDbReady() {
  try {
    await pool.query('SELECT 1');
    return true;
  } catch {
    return false;
  }
}

export default pool;