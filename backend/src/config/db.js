const mysql = require('mysql2/promise');
require('dotenv').config();

let pool = null;
let isConnected = false;

try {
  pool = mysql.createPool({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'ott_platform',
    port: parseInt(process.env.DB_PORT || '3306', 10),
    waitForConnections: true,
    connectionLimit: parseInt(process.env.DB_CONNECTION_LIMIT || '10', 10),
    queueLimit: 0,
    connectTimeout: 5000
  });

  // Verify initial connectivity
  pool.getConnection()
    .then((conn) => {
      console.log('✅ Connected successfully to MySQL Database (' + (process.env.DB_HOST || 'localhost') + ')');
      isConnected = true;
      conn.release();
    })
    .catch((err) => {
      console.warn('⚠️ MySQL connection note:', err.message);
      console.log('ℹ️ Server will seamlessly serve built-in content repository if DB is offline.');
      isConnected = false;
    });
} catch (err) {
  console.warn('⚠️ Could not initialize MySQL pool:', err.message);
}

const query = async (sql, params = []) => {
  if (pool && isConnected) {
    const [rows] = await pool.query(sql, params);
    return rows;
  }
  return null;
};

module.exports = {
  pool,
  query,
  isDbConnected: () => isConnected,
  setConnected: (val) => { isConnected = val; }
};
