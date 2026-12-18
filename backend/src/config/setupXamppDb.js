const mysql = require('mysql2/promise');
const fs = require('fs');
const path = require('path');

async function setupXampp() {
  try {
    const conn = await mysql.createConnection({
      host: 'localhost',
      port: 3306,
      user: 'root',
      password: '',
      multipleStatements: true
    });

    console.log('1. Connected to local XAMPP MySQL (localhost:3306) as root.');
    await conn.query('CREATE DATABASE IF NOT EXISTS free_ott CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;');
    console.log('2. Database "free_ott" verified/created successfully.');
    await conn.query('USE free_ott;');

    const schemaPath = path.resolve(__dirname, '../../../database/schema.sql');
    if (fs.existsSync(schemaPath)) {
      const schemaSql = fs.readFileSync(schemaPath, 'utf8');
      await conn.query(schemaSql);
      console.log('3. All tables from schema.sql created.');
    }

    // Ensure ott_video_sources table exists as requested in instructions
    await conn.query(`
      CREATE TABLE IF NOT EXISTS ott_video_sources (
        id BIGINT AUTO_INCREMENT PRIMARY KEY,
        content_id BIGINT NOT NULL,
        video_url TEXT NOT NULL,
        video_format ENUM('HLS','MP4','EMBED') NOT NULL DEFAULT 'HLS',
        license_name VARCHAR(255),
        license_url TEXT,
        rights_verified_by BIGINT NULL,
        rights_verified_at DATETIME NULL,
        rights_expiry DATETIME NULL,
        is_active BOOLEAN DEFAULT TRUE,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        INDEX idx_content_id (content_id)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
    `);
    console.log('4. Table "ott_video_sources" verified.');

    const seedsPath = path.resolve(__dirname, '../../../database/seeds.sql');
    if (fs.existsSync(seedsPath)) {
      const seedsSql = fs.readFileSync(seedsPath, 'utf8');
      await conn.query(seedsSql);
      console.log('5. Seeds loaded into "free_ott" successfully.');
    }

    const [tables] = await conn.query('SHOW TABLES;');
    console.log('6. Tables now present in free_ott:');
    tables.forEach(t => console.log('   - ' + Object.values(t)[0]));

    await conn.end();
    console.log('\n🎉 SUCCESS: Local XAMPP MySQL database "free_ott" is completely ready!');
  } catch (err) {
    console.error('XAMPP DB Setup error:', err.message);
    process.exit(1);
  }
}

setupXampp();
