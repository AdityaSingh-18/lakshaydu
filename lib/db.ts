import mysql from 'mysql2/promise';

// Debug karne ke liye
console.log("DB_USER:", process.env.DB_USER);
console.log("DB_PASSWORD:", process.env.DB_PASSWORD);

export const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '', // Yahan agar env empty hai toh '' use ho raha hai
  database: process.env.DB_NAME || 'laxseraj_db',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});