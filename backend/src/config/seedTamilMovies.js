const mysql = require('mysql2/promise');

async function seedJailer() {
  try {
    const conn = await mysql.createConnection({ host: 'localhost', user: 'root', password: '', database: 'free_ott' });
    
    // Jailer (2023)
    await conn.query(`
      INSERT INTO ott_contents (content_id, title, description, content_type, language_id, release_year, duration_minutes, rating, featured, status)
      VALUES (9, 'Jailer', 'Tiger Muthuvel Pandian, a retired jailer living a quiet family life in Chennai, goes on a relentless rampage after his police officer son disappears while investigating a ruthless antique idol smuggling syndicate.', 'MOVIE', 1, 2023, 168, 7.9, 1, 'PUBLISHED')
      ON DUPLICATE KEY UPDATE title=VALUES(title), description=VALUES(description);
    `);

    await conn.query(`
      INSERT INTO ott_video_sources (content_id, video_url, video_format, license_name, is_active)
      VALUES (9, 'https://www.youtube.com/watch?v=Y5BeWdODPqo', 'EMBED', 'Official Studio Stream', 1)
      ON DUPLICATE KEY UPDATE video_url=VALUES(video_url);
    `);

    await conn.query(`
      INSERT INTO ott_external_movie_links (link_id, content_id, provider_id, external_movie_url, availability_status)
      VALUES (3, 9, 1, 'https://www.primevideo.com/detail/Jailer/', 'AVAILABLE')
      ON DUPLICATE KEY UPDATE external_movie_url=VALUES(external_movie_url);
    `);

    console.log('✅ Jailer successfully synchronized into free_ott database!');
    await conn.end();
  } catch (err) {
    console.error('Seed error:', err.message);
  }
}

seedJailer();
