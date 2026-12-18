const mysql = require('mysql2/promise');

async function seedJioCinema() {
  try {
    const conn = await mysql.createConnection({
      host: '127.0.0.1',
      port: 3306,
      user: 'root',
      password: '',
      database: 'free_ott'
    });
    
    await conn.query(`
      INSERT INTO ott_external_providers (provider_id, provider_name, provider_code, provider_logo, website_url, brand_color, status)
      VALUES (6, 'JioCinema', 'jiocinema', 'https://upload.wikimedia.org/wikipedia/commons/e/ea/JioCinema_logo.svg', 'https://www.jiocinema.com', '#D9008D', 'ACTIVE')
      ON DUPLICATE KEY UPDATE provider_name=VALUES(provider_name);
    `);

    console.log('✅ JioCinema provider added to MySQL free_ott database!');
    await conn.end();
  } catch (err) {
    console.error('JioCinema seed error:', err);
  }
}

seedJioCinema();
