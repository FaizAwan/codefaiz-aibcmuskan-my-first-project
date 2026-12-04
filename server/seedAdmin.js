// Run once: node server/seedAdmin.js  -> creates the admin account from .env
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import pool from './db.js';
dotenv.config();

(async () => {
  const email = process.env.ADMIN_EMAIL || 'admin@belleatelier.pk';
  const password = process.env.ADMIN_PASSWORD || 'Admin@123';
  const hash = await bcrypt.hash(password, 10);

  await pool.execute(
    `INSERT INTO users (name, email, password_hash, role)
     VALUES ('Store Admin', ?, ?, 'admin')
     ON DUPLICATE KEY UPDATE password_hash = VALUES(password_hash), role = 'admin'`,
    [email, hash]
  );
  console.log(`Admin ready: ${email}`);
  process.exit(0);
})().catch((err) => {
  console.error(err);
  process.exit(1);
});