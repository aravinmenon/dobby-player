-- ==========================================
-- OTT PLATFORM DATABASE SCHEMA (JioHotstar-Style)
-- Free OTT Model: Movies, Web Series & Live Sports
-- ==========================================

-- 1. Users Table
CREATE TABLE IF NOT EXISTS ott_users (
  user_id BIGINT AUTO_INCREMENT PRIMARY KEY,
  full_name VARCHAR(150) NOT NULL,
  email VARCHAR(150) UNIQUE,
  mobile VARCHAR(20) UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  role ENUM('USER','ADMIN') DEFAULT 'USER',
  status ENUM('ACTIVE','INACTIVE') DEFAULT 'ACTIVE',
  avatar_url TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 2. Genres Table
CREATE TABLE IF NOT EXISTS ott_genres (
  genre_id INT AUTO_INCREMENT PRIMARY KEY,
  genre_name VARCHAR(100) NOT NULL UNIQUE,
  slug VARCHAR(100) NOT NULL UNIQUE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 3. Languages Table
CREATE TABLE IF NOT EXISTS ott_languages (
  language_id INT AUTO_INCREMENT PRIMARY KEY,
  language_name VARCHAR(100) NOT NULL UNIQUE,
  language_code VARCHAR(10) NOT NULL UNIQUE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 4. Content (Movies & Series) Table
CREATE TABLE IF NOT EXISTS ott_contents (
  content_id BIGINT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  content_type ENUM('MOVIE','SERIES') NOT NULL,
  language_id INT,
  release_year YEAR,
  duration_minutes INT,
  age_rating VARCHAR(20) DEFAULT 'U/A 13+',
  rating DECIMAL(3,1) DEFAULT 8.0,
  featured BOOLEAN DEFAULT FALSE,
  status ENUM('DRAFT','PUBLISHED','INACTIVE') DEFAULT 'PUBLISHED',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (language_id) REFERENCES ott_languages(language_id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 5. Content <-> Genres Mapping Table
CREATE TABLE IF NOT EXISTS ott_content_genres (
  content_id BIGINT NOT NULL,
  genre_id INT NOT NULL,
  PRIMARY KEY (content_id, genre_id),
  FOREIGN KEY (content_id) REFERENCES ott_contents(content_id) ON DELETE CASCADE,
  FOREIGN KEY (genre_id) REFERENCES ott_genres(genre_id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 6. Seasons Table (for Series)
CREATE TABLE IF NOT EXISTS ott_seasons (
  season_id BIGINT AUTO_INCREMENT PRIMARY KEY,
  content_id BIGINT NOT NULL,
  season_number INT NOT NULL,
  season_title VARCHAR(255),
  UNIQUE KEY unique_season (content_id, season_number),
  FOREIGN KEY (content_id) REFERENCES ott_contents(content_id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 7. Episodes Table
CREATE TABLE IF NOT EXISTS ott_episodes (
  episode_id BIGINT AUTO_INCREMENT PRIMARY KEY,
  season_id BIGINT NOT NULL,
  episode_number INT NOT NULL,
  episode_title VARCHAR(255) NOT NULL,
  description TEXT,
  duration_minutes INT,
  stream_url TEXT,
  thumbnail_url TEXT,
  FOREIGN KEY (season_id) REFERENCES ott_seasons(season_id) ON DELETE CASCADE,
  UNIQUE KEY unique_episode (season_id, episode_number)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 8. Video Assets (Posters, Banners, Trailers, HLS Video Streams)
CREATE TABLE IF NOT EXISTS ott_video_assets (
  asset_id BIGINT AUTO_INCREMENT PRIMARY KEY,
  content_id BIGINT,
  episode_id BIGINT,
  asset_type ENUM('POSTER','BANNER','TRAILER','VIDEO') NOT NULL,
  asset_url TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (content_id) REFERENCES ott_contents(content_id) ON DELETE CASCADE,
  FOREIGN KEY (episode_id) REFERENCES ott_episodes(episode_id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 9. Sports Events Table (Live & Upcoming Sports)
CREATE TABLE IF NOT EXISTS ott_sports_events (
  event_id BIGINT AUTO_INCREMENT PRIMARY KEY,
  event_title VARCHAR(255) NOT NULL,
  sport_name VARCHAR(100) NOT NULL,
  category VARCHAR(100) DEFAULT 'Cricket',
  team_one VARCHAR(150),
  team_two VARCHAR(150),
  team_one_logo TEXT,
  team_two_logo TEXT,
  score_info VARCHAR(255) DEFAULT 'Match yet to begin',
  event_status ENUM('UPCOMING','LIVE','COMPLETED') DEFAULT 'UPCOMING',
  start_time DATETIME,
  stream_url TEXT,
  poster_url TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 10. Watch History Table (Playback position resume)
CREATE TABLE IF NOT EXISTS ott_watch_history (
  history_id BIGINT AUTO_INCREMENT PRIMARY KEY,
  user_id BIGINT NOT NULL,
  content_id BIGINT NOT NULL,
  episode_id BIGINT,
  playback_seconds INT DEFAULT 0,
  duration_seconds INT DEFAULT 0,
  completed BOOLEAN DEFAULT FALSE,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES ott_users(user_id) ON DELETE CASCADE,
  FOREIGN KEY (content_id) REFERENCES ott_contents(content_id) ON DELETE CASCADE,
  FOREIGN KEY (episode_id) REFERENCES ott_episodes(episode_id) ON DELETE SET NULL,
  UNIQUE KEY unique_watch (user_id, content_id, episode_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 11. Watchlist Table
CREATE TABLE IF NOT EXISTS ott_watchlist (
  watchlist_id BIGINT AUTO_INCREMENT PRIMARY KEY,
  user_id BIGINT NOT NULL,
  content_id BIGINT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES ott_users(user_id) ON DELETE CASCADE,
  FOREIGN KEY (content_id) REFERENCES ott_contents(content_id) ON DELETE CASCADE,
  UNIQUE KEY unique_watchlist (user_id, content_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 12. Featured Hero Banners
CREATE TABLE IF NOT EXISTS ott_banners (
  banner_id BIGINT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  subtitle VARCHAR(255),
  image_url TEXT NOT NULL,
  content_id BIGINT,
  badge_text VARCHAR(50) DEFAULT 'FREE',
  display_order INT DEFAULT 0,
  is_active BOOLEAN DEFAULT TRUE,
  FOREIGN KEY (content_id) REFERENCES ott_contents(content_id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 13. External Streaming Providers (Amazon Prime Video, Disney+ Hotstar, Netflix, etc.)
CREATE TABLE IF NOT EXISTS ott_external_providers (
  provider_id INT AUTO_INCREMENT PRIMARY KEY,
  provider_name VARCHAR(100) NOT NULL UNIQUE,
  provider_code VARCHAR(50) NOT NULL UNIQUE,
  provider_logo TEXT NOT NULL,
  website_url VARCHAR(255),
  brand_color VARCHAR(30) DEFAULT '#00A8E1',
  status ENUM('ACTIVE','INACTIVE') DEFAULT 'ACTIVE',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 14. External Movie Links (Official deep links to external streaming platforms)
CREATE TABLE IF NOT EXISTS ott_external_movie_links (
  link_id BIGINT AUTO_INCREMENT PRIMARY KEY,
  content_id BIGINT NOT NULL,
  provider_id INT NOT NULL,
  external_movie_url TEXT NOT NULL,
  availability_status ENUM('AVAILABLE','COMING_SOON','RENTAL','SUBSCRIPTION') DEFAULT 'AVAILABLE',
  badge_text VARCHAR(50) DEFAULT 'Watch on Prime Video',
  notes VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (content_id) REFERENCES ott_contents(content_id) ON DELETE CASCADE,
  FOREIGN KEY (provider_id) REFERENCES ott_external_providers(provider_id) ON DELETE CASCADE,
  UNIQUE KEY unique_movie_provider (content_id, provider_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 15. Content Rights & Licensing Table (Strict verification before publishing)
CREATE TABLE IF NOT EXISTS ott_content_licenses (
  license_id BIGINT AUTO_INCREMENT PRIMARY KEY,
  content_id BIGINT NOT NULL,
  license_type ENUM('PUBLIC_DOMAIN','CREATIVE_COMMONS','STUDIO_AUTHORIZED','EXTERNAL_PROVIDER','OPEN_SOURCE') NOT NULL,
  rights_holder VARCHAR(255) DEFAULT 'Public Domain / Studio Partner',
  license_status ENUM('VERIFIED','PENDING','EXPIRED') DEFAULT 'VERIFIED',
  authorized_stream_url TEXT,
  source_api ENUM('INTERNAL','TMDB','INTERNET_ARCHIVE','YOUTUBE','TVMAZE','OMDB') DEFAULT 'INTERNAL',
  verification_notes TEXT,
  expiry_date DATE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (content_id) REFERENCES ott_contents(content_id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
