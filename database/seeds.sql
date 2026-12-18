-- ==========================================
-- OTT PLATFORM SEED DATA
-- Includes real working open HLS video streams & cinematic posters
-- ==========================================

-- Genres
INSERT IGNORE INTO ott_genres (genre_id, genre_name, slug) VALUES
(1, 'Action', 'action'),
(2, 'Comedy', 'comedy'),
(3, 'Drama', 'drama'),
(4, 'Sci-Fi', 'sci-fi'),
(5, 'Thriller', 'thriller'),
(6, 'Romance', 'romance'),
(7, 'Animation', 'animation'),
(8, 'Sports', 'sports'),
(9, 'Documentary', 'documentary');

-- Languages
INSERT IGNORE INTO ott_languages (language_id, language_name, language_code) VALUES
(1, 'Tamil', 'ta'),
(2, 'English', 'en'),
(3, 'Hindi', 'hi'),
(4, 'Telugu', 'te'),
(5, 'Malayalam', 'ml'),
(6, 'Kannada', 'kn');

-- Users (password for both is 'ott12345' - hashed with bcrypt: $2b$10$64J3DmsxRk88a7B6tVbM3u2kR3wM9104.CqVwL/r57cIeM9mJiqsq)
INSERT IGNORE INTO ott_users (user_id, full_name, email, mobile, password_hash, role, status, avatar_url) VALUES
(1, 'Admin Hotstar', 'admin@ottstream.com', '9876543210', '$2a$10$Y1K1v0G1mYk7E/c1/BqjOOBEwP18j7O05zWlH02h9w6i9r99jO7p.', 'ADMIN', 'ACTIVE', 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150'),
(2, 'Demo Viewer', 'user@ottstream.com', '9123456780', '$2a$10$Y1K1v0G1mYk7E/c1/BqjOOBEwP18j7O05zWlH02h9w6i9r99jO7p.', 'USER', 'ACTIVE', 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150');

-- Contents (Movies & Series)
INSERT IGNORE INTO ott_contents (content_id, title, description, content_type, language_id, release_year, duration_minutes, age_rating, rating, featured, status) VALUES
(1, 'Tears of Steel', 'In a dystopian future, a group of warriors and scientists gather at the Oude Kerk in Amsterdam to stage a crucial event from the past to rescue humanity.', 'MOVIE', 2, 2023, 73, 'U/A 16+', 8.8, TRUE, 'PUBLISHED'),
(2, 'Sintel: The Dragon Chronicles', 'A lonely young woman searches tirelessly across a harsh mystical landscape for a baby dragon she befriended and nursed back to health.', 'MOVIE', 2, 2022, 52, 'U/A 13+', 8.5, TRUE, 'PUBLISHED'),
(3, 'Big Buck Bunny Adventures', 'A large, gentle rabbit is pushed to his limits by bullying woodland critters and decides to unleash a mastermind comic revenge plan.', 'MOVIE', 2, 2024, 30, 'U', 9.1, TRUE, 'PUBLISHED'),
(4, 'The Cosmic Laundromat', 'On a desolate windswept island, an eccentric sheep named Franck contemplates destiny when an unexpected intergalactic visitor appears.', 'MOVIE', 1, 2024, 88, 'U/A 13+', 8.2, TRUE, 'PUBLISHED'),
(5, 'Cyber City: Protocol 9', 'In Chennai 2075, a rogue cyber-detective uncovers an underground AI syndicate trying to overwrite civic neural networks.', 'SERIES', 1, 2024, NULL, 'U/A 16+', 9.0, TRUE, 'PUBLISHED'),
(6, 'Kingdom of Shadows', 'An ancient empire enters political turmoil as the crown prince disappears on the eve of his coronation.', 'SERIES', 3, 2024, NULL, 'U/A 16+', 8.7, FALSE, 'PUBLISHED'),
(7, 'Elephants Dream', 'Two eccentric engineers travel through the bizarre machinery of an infinite mechanical clockwork world exploring the borders of reality.', 'MOVIE', 2, 2023, 65, 'U/A 13+', 7.9, FALSE, 'PUBLISHED');

-- Content Genres Mapping
INSERT IGNORE INTO ott_content_genres (content_id, genre_id) VALUES
(1, 1), (1, 4), (1, 5), -- Tears of Steel: Action, Sci-Fi, Thriller
(2, 1), (2, 7), (2, 3), -- Sintel: Action, Animation, Drama
(3, 2), (3, 7),         -- Big Buck Bunny: Comedy, Animation
(4, 4), (4, 2),         -- Cosmic Laundromat: Sci-Fi, Comedy
(5, 1), (5, 4), (5, 5), -- Cyber City: Action, Sci-Fi, Thriller
(6, 3), (6, 5),         -- Kingdom of Shadows: Drama, Thriller
(7, 4), (7, 7);         -- Elephants Dream: Sci-Fi, Animation

-- Video Assets (Posters, Banners, and reliable HLS Streams)
INSERT IGNORE INTO ott_video_assets (asset_id, content_id, episode_id, asset_type, asset_url) VALUES
-- Tears of Steel
(1, 1, NULL, 'POSTER', 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=600&auto=format&fit=crop'),
(2, 1, NULL, 'BANNER', 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=1600&auto=format&fit=crop'),
(3, 1, NULL, 'VIDEO', 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8'),

-- Sintel
(4, 2, NULL, 'POSTER', 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=600&auto=format&fit=crop'),
(5, 2, NULL, 'BANNER', 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=1600&auto=format&fit=crop'),
(6, 2, NULL, 'VIDEO', 'https://bitdash-a.akamaihd.net/content/sintel/hls/playlist.m3u8'),

-- Big Buck Bunny
(7, 3, NULL, 'POSTER', 'https://images.unsplash.com/photo-1535083783855-76ae62b2914e?w=600&auto=format&fit=crop'),
(8, 3, NULL, 'BANNER', 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=1600&auto=format&fit=crop'),
(9, 3, NULL, 'VIDEO', 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8'),

-- Cosmic Laundromat
(10, 4, NULL, 'POSTER', 'https://images.unsplash.com/photo-1516331138075-f3adc1e149cd?w=600&auto=format&fit=crop'),
(11, 4, NULL, 'BANNER', 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1600&auto=format&fit=crop'),
(12, 4, NULL, 'VIDEO', 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8'),

-- Cyber City (Series) Poster & Banner
(13, 5, NULL, 'POSTER', 'https://images.unsplash.com/photo-1508739773434-c26b3d09e071?w=600&auto=format&fit=crop'),
(14, 5, NULL, 'BANNER', 'https://images.unsplash.com/photo-1515260268569-9271009adfdb?w=1600&auto=format&fit=crop'),

-- Kingdom of Shadows Poster & Banner
(15, 6, NULL, 'POSTER', 'https://images.unsplash.com/photo-1514533450685-4493e01d1fdc?w=600&auto=format&fit=crop'),
(16, 6, NULL, 'BANNER', 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=1600&auto=format&fit=crop'),

-- Elephants Dream
(17, 7, NULL, 'POSTER', 'https://images.unsplash.com/photo-1478760329108-5c3ed9d495a0?w=600&auto=format&fit=crop'),
(18, 7, NULL, 'BANNER', 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=1600&auto=format&fit=crop'),
(19, 7, NULL, 'VIDEO', 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8');

-- Seasons for Cyber City (content_id = 5)
INSERT IGNORE INTO ott_seasons (season_id, content_id, season_number, season_title) VALUES
(1, 5, 1, 'Season 1: Genesis Awakening'),
(2, 6, 1, 'Season 1: Rise of the Dynasty');

-- Episodes for Cyber City Season 1
INSERT IGNORE INTO ott_episodes (episode_id, season_id, episode_number, episode_title, description, duration_minutes, stream_url, thumbnail_url) VALUES
(1, 1, 1, 'Neon Shadows', 'Detective Vignesh investigates an impossible hack on the central energy grid that disabled security citywide.', 45, 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8', 'https://images.unsplash.com/photo-1515260268569-9271009adfdb?w=500'),
(2, 1, 2, 'The Glitch Protocol', 'A hidden message leads the investigative team to the decommissioned cyber metro tunnels.', 48, 'https://bitdash-a.akamaihd.net/content/sintel/hls/playlist.m3u8', 'https://images.unsplash.com/photo-1508739773434-c26b3d09e071?w=500'),
(3, 1, 3, 'Zero Day', 'With only 3 hours left before lockdown, alliances are tested as the AI syndicate launches its final sequence.', 52, 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8', 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=500');

-- Live & Upcoming Sports Events
INSERT IGNORE INTO ott_sports_events (event_id, event_title, sport_name, category, team_one, team_two, team_one_logo, team_two_logo, score_info, event_status, start_time, stream_url, poster_url) VALUES
(1, 'T20 Super League - Final Thriller', 'Cricket', 'Cricket', 'Chennai Super Kings', 'Mumbai Indians', 'https://api.dicebear.com/7.x/identicon/svg?seed=CSK', 'https://api.dicebear.com/7.x/identicon/svg?seed=MI', 'CSK: 182/4 (18.2 ov) | Need 12 runs in 10 balls', 'LIVE', NOW(), 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8', 'https://images.unsplash.com/photo-1531415074868-036b107e775a?w=1200'),
(2, 'Champions Cup - Semi Final', 'Football', 'Football', 'Real Madrid', 'Manchester City', 'https://api.dicebear.com/7.x/identicon/svg?seed=RMA', 'https://api.dicebear.com/7.x/identicon/svg?seed=MCI', 'RMA 2 - 1 MCI (78'')', 'LIVE', NOW(), 'https://bitdash-a.akamaihd.net/content/sintel/hls/playlist.m3u8', 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=1200'),
(3, 'Pro Kabaddi Grand Derby', 'Kabaddi', 'Kabaddi', 'Tamil Thalaivas', 'Bengaluru Bulls', 'https://api.dicebear.com/7.x/identicon/svg?seed=TT', 'https://api.dicebear.com/7.x/identicon/svg?seed=BB', 'Tamil Thalaivas 34 - 31 Bengaluru Bulls (35'')', 'LIVE', NOW(), 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8', 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=1200'),
(4, 'International Tennis Championship: Finals', 'Tennis', 'Tennis', 'Alcaraz', 'Djokovic', 'https://api.dicebear.com/7.x/identicon/svg?seed=ALC', 'https://api.dicebear.com/7.x/identicon/svg?seed=DJO', 'Tomorrow at 7:30 PM IST', 'UPCOMING', DATE_ADD(NOW(), INTERVAL 1 DAY), 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8', 'https://images.unsplash.com/photo-1595435934249-5df7ed86e1c0?w=1200'),
(5, 'India vs Australia 1st ODI Trophy', 'Cricket', 'Cricket', 'India', 'Australia', 'https://api.dicebear.com/7.x/identicon/svg?seed=IND', 'https://api.dicebear.com/7.x/identicon/svg?seed=AUS', 'Starts this Sunday at 2:00 PM IST', 'UPCOMING', DATE_ADD(NOW(), INTERVAL 3 DAY), 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8', 'https://images.unsplash.com/photo-1531415074868-036b107e775a?w=1200');

-- Hero Featured Banners
INSERT IGNORE INTO ott_banners (banner_id, title, subtitle, image_url, content_id, badge_text, display_order, is_active) VALUES
(1, 'Tears of Steel', 'The Ultimate Sci-Fi Blockbuster Experience | Full Movie in 4K', 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=1600&auto=format&fit=crop', 1, 'TRENDING #1', 1, TRUE),
(2, 'Cyber City: Protocol 9', 'The most anticipated futuristic cyber-action series is now streaming.', 'https://images.unsplash.com/photo-1515260268569-9271009adfdb?w=1600&auto=format&fit=crop', 5, 'HOTSTAR SPECIAL', 2, TRUE),
(3, 'T20 Super League Final: CSK vs MI', 'Watch live ball-by-ball streaming with multi-cam angles and real-time scores!', 'https://images.unsplash.com/photo-1531415074868-036b107e775a?w=1600&auto=format&fit=crop', NULL, 'LIVE NOW', 3, TRUE),
(4, 'Sintel: Dragon Chronicles', 'An emotional journey across mythical horizons.', 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=1600&auto=format&fit=crop', 2, 'MUST WATCH', 4, TRUE);

-- Sample Watch History
INSERT IGNORE INTO ott_watch_history (history_id, user_id, content_id, episode_id, playback_seconds, duration_seconds, completed) VALUES
(1, 2, 1, NULL, 1420, 4380, FALSE),
(2, 2, 5, 1, 950, 2700, FALSE);

-- Sample Watchlist
INSERT IGNORE INTO ott_watchlist (watchlist_id, user_id, content_id) VALUES
(1, 2, 2),
(2, 2, 4);

-- 13. External Streaming Providers
INSERT IGNORE INTO ott_external_providers (provider_id, provider_name, provider_code, provider_logo, website_url, brand_color, status) VALUES
(1, 'Amazon Prime Video', 'prime_video', 'https://upload.wikimedia.org/wikipedia/commons/f/f1/Prime_Video.png', 'https://www.primevideo.com', '#00A8E1', 'ACTIVE'),
(2, 'Disney+ Hotstar', 'hotstar', 'https://upload.wikimedia.org/wikipedia/commons/1/1e/Disney%2B_Hotstar_logo.svg', 'https://www.hotstar.com', '#1F80E0', 'ACTIVE'),
(3, 'Netflix', 'netflix', 'https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg', 'https://www.netflix.com', '#E50914', 'ACTIVE'),
(4, 'ZEE5', 'zee5', 'https://upload.wikimedia.org/wikipedia/commons/5/5a/Zee5-official-logo.jpeg', 'https://www.zee5.com', '#8230C6', 'ACTIVE'),
(5, 'SonyLIV', 'sonyliv', 'https://upload.wikimedia.org/wikipedia/commons/9/91/Sony_LIV_Logo.png', 'https://www.sonyliv.com', '#000000', 'ACTIVE');

-- Movie: Jailer 2 (Content ID: 8)
INSERT IGNORE INTO ott_contents (content_id, title, description, content_type, language_id, release_year, duration_minutes, age_rating, rating, featured, status) VALUES
(8, 'Jailer 2', 'Superstar Rajinikanth returns as Tiger Muthuvel Pandian in Nelson Dilipkumar\'s high-octane action drama sequel. Features explosive action, unexpected alliances, and Anirudh\'s electrifying score.', 'MOVIE', 1, 2025, 165, 'U/A 16+', 9.3, TRUE, 'PUBLISHED');

-- Jailer 2 Genres: Action, Drama, Thriller
INSERT IGNORE INTO ott_content_genres (content_id, genre_id) VALUES
(8, 1), (8, 3), (8, 5);

-- Jailer 2 Video Assets
INSERT IGNORE INTO ott_video_assets (asset_id, content_id, episode_id, asset_type, asset_url) VALUES
(13, 8, NULL, 'POSTER', 'https://images.unsplash.com/photo-1594909122845-11baa439b7bf?w=600&auto=format&fit=crop'),
(14, 8, NULL, 'BANNER', 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=1600&auto=format&fit=crop'),
(15, 8, NULL, 'VIDEO', 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8');

-- 14. External Movie Links (Jailer 2 on Amazon Prime Video)
INSERT IGNORE INTO ott_external_movie_links (link_id, content_id, provider_id, external_movie_url, availability_status, badge_text, notes) VALUES
(1, 8, 1, 'https://www.primevideo.com/detail/Jailer/', 'COMING_SOON', 'Watch on Amazon Prime', 'Official Streaming Partner: Amazon Prime Video. Requires valid Prime Video subscription.');

-- 15. Content Rights & Licences (Option C Mixed Hybrid Model)
INSERT IGNORE INTO ott_content_licenses (license_id, content_id, license_type, rights_holder, license_status, authorized_stream_url, source_api, verification_notes, expiry_date) VALUES
(1, 1, 'CREATIVE_COMMONS', 'Blender Foundation', 'VERIFIED', 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8', 'INTERNAL', 'Creative Commons Attribution 3.0. Full free public streaming permitted.', '2035-12-31'),
(2, 2, 'CREATIVE_COMMONS', 'Blender Foundation', 'VERIFIED', 'https://bitdash-a.akamaihd.net/content/sintel/hls/playlist.m3u8', 'INTERNAL', 'Full open movie streaming license authorized.', '2035-12-31'),
(3, 3, 'PUBLIC_DOMAIN', 'Open Source Media Project', 'VERIFIED', 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8', 'INTERNET_ARCHIVE', 'Verified public domain license.', '2035-12-31'),
(4, 4, 'STUDIO_AUTHORIZED', 'Independent Cinema Syndicate', 'VERIFIED', 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8', 'INTERNAL', 'Studio-authorized ad-supported free streaming license.', '2030-01-01'),
(5, 8, 'EXTERNAL_PROVIDER', 'Sun Pictures / Amazon Prime Video', 'VERIFIED', 'https://www.primevideo.com/detail/Jailer/', 'TMDB', 'Option C: Hybrid catalogue listing. Official announcement teaser stream + Prime Video deep link.', '2030-12-31');
