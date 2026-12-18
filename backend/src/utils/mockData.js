// Built-in data matching schema.sql and seeds.sql
// Used when MySQL database is initializing or in standalone testing mode

const genres = [
  { genre_id: 1, genre_name: 'Action', slug: 'action' },
  { genre_id: 2, genre_name: 'Comedy', slug: 'comedy' },
  { genre_id: 3, genre_name: 'Drama', slug: 'drama' },
  { genre_id: 4, genre_name: 'Sci-Fi', slug: 'sci-fi' },
  { genre_id: 5, genre_name: 'Thriller', slug: 'thriller' },
  { genre_id: 6, genre_name: 'Romance', slug: 'romance' },
  { genre_id: 7, genre_name: 'Animation', slug: 'animation' },
  { genre_id: 8, genre_name: 'Sports', slug: 'sports' },
  { genre_id: 9, genre_name: 'Documentary', slug: 'documentary' }
];

const languages = [
  { language_id: 1, language_name: 'Tamil', language_code: 'ta' },
  { language_id: 2, language_name: 'English', language_code: 'en' },
  { language_id: 3, language_name: 'Hindi', language_code: 'hi' },
  { language_id: 4, language_name: 'Telugu', language_code: 'te' },
  { language_id: 5, language_name: 'Malayalam', language_code: 'ml' },
  { language_id: 6, language_name: 'Kannada', language_code: 'kn' }
];

const banners = [
  {
    banner_id: 1,
    title: 'Tears of Steel',
    subtitle: 'The Ultimate Sci-Fi Blockbuster Experience | Full Movie in 4K',
    image_url: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=1600&auto=format&fit=crop',
    content_id: 1,
    badge_text: 'TRENDING #1',
    display_order: 1,
    content_type: 'MOVIE'
  },
  {
    banner_id: 2,
    title: 'Cyber City: Protocol 9',
    subtitle: 'The most anticipated futuristic cyber-action series is now streaming.',
    image_url: 'https://images.unsplash.com/photo-1515260268569-9271009adfdb?w=1600&auto=format&fit=crop',
    content_id: 5,
    badge_text: 'HOTSTAR SPECIAL',
    display_order: 2,
    content_type: 'SERIES'
  },
  {
    banner_id: 3,
    title: 'T20 Super League Final: CSK vs MI',
    subtitle: 'Watch live ball-by-ball streaming with multi-cam angles and real-time scores!',
    image_url: 'https://images.unsplash.com/photo-1531415074868-036b107e775a?w=1600&auto=format&fit=crop',
    content_id: null,
    badge_text: 'LIVE NOW',
    display_order: 3,
    sports_id: 1,
    content_type: 'SPORTS'
  },
  {
    banner_id: 4,
    title: 'Sintel: Dragon Chronicles',
    subtitle: 'An emotional journey across mythical horizons with an unforgettable climax.',
    image_url: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=1600&auto=format&fit=crop',
    content_id: 2,
    badge_text: 'MUST WATCH',
    display_order: 4,
    content_type: 'MOVIE'
  },
  {
    banner_id: 5,
    title: 'Jailer 2',
    subtitle: 'Superstar Rajinikanth returns! Official Streaming Partner: Amazon Prime Video.',
    image_url: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=1600&auto=format&fit=crop',
    content_id: 8,
    badge_text: 'AMAZON PRIME VIDEO',
    display_order: 1,
    content_type: 'MOVIE'
  }
];

const contents = [
  {
    content_id: 1,
    title: 'Tears of Steel',
    description: 'In a dystopian future, a group of warriors and scientists gather at the Oude Kerk in Amsterdam to stage a crucial event from the past to rescue humanity.',
    content_type: 'MOVIE',
    language_id: 2,
    language_name: 'English',
    release_year: 2023,
    duration_minutes: 73,
    age_rating: 'U/A 16+',
    rating: 8.8,
    featured: true,
    status: 'PUBLISHED',
    genres: ['Action', 'Sci-Fi', 'Thriller'],
    poster_url: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=600&auto=format&fit=crop',
    banner_url: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=1600&auto=format&fit=crop',
    stream_url: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8'
  },
  {
    content_id: 2,
    title: 'Sintel: The Dragon Chronicles',
    description: 'A lonely young woman searches tirelessly across a harsh mystical landscape for a baby dragon she befriended and nursed back to health.',
    content_type: 'MOVIE',
    language_id: 2,
    language_name: 'English',
    release_year: 2022,
    duration_minutes: 52,
    age_rating: 'U/A 13+',
    rating: 8.5,
    featured: true,
    status: 'PUBLISHED',
    genres: ['Action', 'Animation', 'Drama'],
    poster_url: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=600&auto=format&fit=crop',
    banner_url: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=1600&auto=format&fit=crop',
    stream_url: 'https://bitdash-a.akamaihd.net/content/sintel/hls/playlist.m3u8'
  },
  {
    content_id: 3,
    title: 'Big Buck Bunny Adventures',
    description: 'A large, gentle rabbit is pushed to his limits by bullying woodland critters and decides to unleash a mastermind comic revenge plan.',
    content_type: 'MOVIE',
    language_id: 2,
    language_name: 'English',
    release_year: 2024,
    duration_minutes: 30,
    age_rating: 'U',
    rating: 9.1,
    featured: true,
    status: 'PUBLISHED',
    genres: ['Comedy', 'Animation'],
    poster_url: 'https://images.unsplash.com/photo-1535083783855-76ae62b2914e?w=600&auto=format&fit=crop',
    banner_url: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=1600&auto=format&fit=crop',
    stream_url: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8'
  },
  {
    content_id: 4,
    title: 'The Cosmic Laundromat',
    description: 'On a desolate windswept island, an eccentric sheep named Franck contemplates destiny when an unexpected intergalactic visitor appears.',
    content_type: 'MOVIE',
    language_id: 1,
    language_name: 'Tamil',
    release_year: 2024,
    duration_minutes: 88,
    age_rating: 'U/A 13+',
    rating: 8.2,
    featured: true,
    status: 'PUBLISHED',
    genres: ['Sci-Fi', 'Comedy'],
    poster_url: 'https://images.unsplash.com/photo-1516331138075-f3adc1e149cd?w=600&auto=format&fit=crop',
    banner_url: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1600&auto=format&fit=crop',
    stream_url: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8'
  },
  {
    content_id: 5,
    title: 'Cyber City: Protocol 9',
    description: 'In Chennai 2075, a rogue cyber-detective uncovers an underground AI syndicate trying to overwrite civic neural networks.',
    content_type: 'SERIES',
    language_id: 1,
    language_name: 'Tamil',
    release_year: 2024,
    duration_minutes: null,
    age_rating: 'U/A 16+',
    rating: 9.0,
    featured: true,
    status: 'PUBLISHED',
    genres: ['Action', 'Sci-Fi', 'Thriller'],
    poster_url: 'https://images.unsplash.com/photo-1508739773434-c26b3d09e071?w=600&auto=format&fit=crop',
    banner_url: 'https://images.unsplash.com/photo-1515260268569-9271009adfdb?w=1600&auto=format&fit=crop',
    seasons: [
      {
        season_id: 1,
        season_number: 1,
        season_title: 'Season 1: Genesis Awakening',
        episodes: [
          {
            episode_id: 1,
            episode_number: 1,
            episode_title: 'Neon Shadows',
            description: 'Detective Vignesh investigates an impossible hack on the central energy grid that disabled security citywide.',
            duration_minutes: 45,
            stream_url: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8',
            thumbnail_url: 'https://images.unsplash.com/photo-1515260268569-9271009adfdb?w=500'
          },
          {
            episode_id: 2,
            episode_number: 2,
            episode_title: 'The Glitch Protocol',
            description: 'A hidden message leads the investigative team to the decommissioned cyber metro tunnels.',
            duration_minutes: 48,
            stream_url: 'https://bitdash-a.akamaihd.net/content/sintel/hls/playlist.m3u8',
            thumbnail_url: 'https://images.unsplash.com/photo-1508739773434-c26b3d09e071?w=500'
          },
          {
            episode_id: 3,
            episode_number: 3,
            episode_title: 'Zero Day',
            description: 'With only 3 hours left before lockdown, alliances are tested as the AI syndicate launches its final sequence.',
            duration_minutes: 52,
            stream_url: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8',
            thumbnail_url: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=500'
          }
        ]
      }
    ]
  },
  {
    content_id: 6,
    title: 'Kingdom of Shadows',
    description: 'An ancient empire enters political turmoil as the crown prince disappears on the eve of his coronation.',
    content_type: 'SERIES',
    language_id: 3,
    language_name: 'Hindi',
    release_year: 2024,
    duration_minutes: null,
    age_rating: 'U/A 16+',
    rating: 8.7,
    featured: false,
    status: 'PUBLISHED',
    genres: ['Drama', 'Thriller'],
    poster_url: 'https://images.unsplash.com/photo-1514533450685-4493e01d1fdc?w=600&auto=format&fit=crop',
    banner_url: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=1600&auto=format&fit=crop',
    seasons: [
      {
        season_id: 2,
        season_number: 1,
        season_title: 'Season 1: Rise of the Dynasty',
        episodes: [
          {
            episode_id: 4,
            episode_number: 1,
            episode_title: 'The Stolen Crown',
            description: 'Whispers spread across the castle walls as guards fail to find the heir.',
            duration_minutes: 50,
            stream_url: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8',
            thumbnail_url: 'https://images.unsplash.com/photo-1514533450685-4493e01d1fdc?w=500'
          }
        ]
      }
    ]
  },
  {
    content_id: 7,
    title: 'Elephants Dream',
    description: 'Two eccentric engineers travel through the bizarre machinery of an infinite mechanical clockwork world exploring the borders of reality.',
    content_type: 'MOVIE',
    language_id: 2,
    language_name: 'English',
    release_year: 2023,
    duration_minutes: 65,
    age_rating: 'U/A 13+',
    rating: 7.9,
    featured: false,
    status: 'PUBLISHED',
    genres: ['Sci-Fi', 'Animation'],
    poster_url: 'https://images.unsplash.com/photo-1478760329108-5c3ed9d495a0?w=600&auto=format&fit=crop',
    banner_url: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=1600&auto=format&fit=crop',
    stream_url: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8'
  },
  {
    content_id: 8,
    title: 'Jailer 2',
    description: "Superstar Rajinikanth returns as Tiger Muthuvel Pandian in Nelson Dilipkumar's high-octane action drama sequel. Features explosive action, unexpected alliances, and Anirudh's electrifying score. Full movie streams only on licensed partners (e.g. Amazon Prime Video) — not available as free re-host.",
    content_type: 'MOVIE',
    language_id: 1,
    language_name: 'Tamil',
    release_year: 2025,
    duration_minutes: 165,
    age_rating: 'U/A 16+',
    rating: 9.3,
    featured: true,
    status: 'PUBLISHED',
    genres: ['Action', 'Drama', 'Thriller'],
    cast: 'Superstar Rajinikanth, Mohanlal, Shiva Rajkumar',
    director: 'Nelson Dilipkumar',
    music: 'Anirudh Ravichander',
    is_external: true,
    primary_provider: 'Amazon Prime Video',
    external_movie_url: 'https://www.primevideo.com/detail/Jailer/',
    tmdb_id: 1144793,
    poster_url: 'https://images.unsplash.com/photo-1594909122845-11baa439b7bf?w=600&auto=format&fit=crop',
    banner_url: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=1600&auto=format&fit=crop',
    // Official trailer / teaser only inside StreamStar (full film = partner app)
    stream_url: 'https://www.youtube.com/watch?v=Y5BeWdODPqo',
    trailer_url: 'https://www.youtube.com/watch?v=Y5BeWdODPqo'
  },
  {
    content_id: 9,
    title: 'Jailer',
    description: 'Tiger Muthuvel Pandian, a retired jailer living a quiet family life in Chennai, goes on a relentless rampage after his police officer son disappears while investigating a ruthless antique idol smuggling syndicate.',
    content_type: 'MOVIE',
    language_id: 1,
    language_name: 'Tamil',
    release_year: 2023,
    duration_minutes: 168,
    age_rating: 'U/A 16+',
    rating: 7.9,
    featured: true,
    status: 'PUBLISHED',
    genres: ['Action', 'Crime', 'Thriller'],
    cast: 'Superstar Rajinikanth, Mohanlal, Shiva Rajkumar, Jackie Shroff, Ramya Krishnan, Tamannaah',
    director: 'Nelson Dilipkumar',
    music: 'Anirudh Ravichander',
    is_external: true,
    primary_provider: 'Amazon Prime Video',
    poster_url: 'https://image.tmdb.org/t/p/w500/q2U0L1FhDwhvH2vJ40n2K8b6T4O.jpg',
    banner_url: 'https://image.tmdb.org/t/p/original/9n2tJBplPbg9v054qTkzk1Q570S.jpg',
    stream_url: 'https://www.youtube.com/watch?v=Y5BeWdODPqo'
  },
  {
    content_id: 10,
    title: 'Leo',
    description: 'Parthiban is a mild-mannered cafe owner in Kashmir who inadvertently fends off a gang of murderous thugs, drawing the attention of an international cartel that claims he is Leo Das.',
    content_type: 'MOVIE',
    language_id: 1,
    language_name: 'Tamil',
    release_year: 2023,
    duration_minutes: 150,
    age_rating: 'U/A 16+',
    rating: 7.3,
    featured: true,
    status: 'PUBLISHED',
    genres: ['Action', 'Crime', 'Thriller'],
    cast: 'Thalapathy Vijay, Trisha Krishnan, Sanjay Dutt, Arjun Sarja',
    director: 'Lokesh Kanagaraj',
    music: 'Anirudh Ravichander',
    is_external: true,
    primary_provider: 'Netflix',
    poster_url: 'https://image.tmdb.org/t/p/w500/pIQYqL1d1iJd2B23nK3c0vL6F8u.jpg',
    banner_url: 'https://image.tmdb.org/t/p/original/t5zCBSB5xMDKcDqe91qahCOUYVV.jpg',
    stream_url: 'https://www.youtube.com/watch?v=Po3jStA673E'
  },
  {
    content_id: 11,
    title: 'Vikram',
    description: 'A special investigator uncovers a syndicate of masked vigilantes led by a ghost from the past battling a cold-blooded drug kingpin, Sandhanam, and the shadowy boss Rolex.',
    content_type: 'MOVIE',
    language_id: 1,
    language_name: 'Tamil',
    release_year: 2022,
    duration_minutes: 174,
    age_rating: 'U/A 16+',
    rating: 8.3,
    featured: true,
    status: 'PUBLISHED',
    genres: ['Action', 'Thriller', 'Crime'],
    cast: 'Kamal Haasan, Vijay Sethupathi, Fahadh Faasil, Suriya',
    director: 'Lokesh Kanagaraj',
    music: 'Anirudh Ravichander',
    is_external: true,
    primary_provider: 'JioHotstar',
    poster_url: 'https://image.tmdb.org/t/p/w500/gslwFqC7kL22a61eXvW7dYy5J7e.jpg',
    banner_url: 'https://image.tmdb.org/t/p/original/Am1vYg7c413rN5r6H8rD32V2F.jpg',
    stream_url: 'https://www.youtube.com/watch?v=OKBMCL-frPU'
  },
  {
    content_id: 12,
    title: 'Brahmastra Part One: Shiva',
    description: 'Shiva, a young DJ in Mumbai, discovers his secret connection to fire and the ancient secret society of the Brahmānsh guardians.',
    content_type: 'MOVIE',
    language_id: 3,
    language_name: 'Hindi',
    release_year: 2022,
    duration_minutes: 167,
    age_rating: 'U/A 13+',
    rating: 7.2,
    featured: true,
    status: 'PUBLISHED',
    genres: ['Action', 'Fantasy', 'Adventure'],
    cast: 'Ranbir Kapoor, Alia Bhatt, Amitabh Bachchan, Shah Rukh Khan, Nagarjuna',
    director: 'Ayan Mukerji',
    music: 'Pritam',
    is_external: true,
    primary_provider: 'JioHotstar',
    poster_url: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=600&auto=format&fit=crop',
    banner_url: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=1600&auto=format&fit=crop',
    stream_url: 'https://www.youtube.com/watch?v=V5ZzbozPRKE'
  },
  {
    content_id: 15,
    title: 'Baashha (Tamil Full Movie)',
    description: 'Superstar Rajinikanth stars in this iconic Tamil action drama about an auto driver in Chennai who conceals his legendary past as a fearless underworld don in Mumbai.',
    content_type: 'MOVIE',
    language_id: 1,
    language_name: 'Tamil',
    release_year: 1995,
    duration_minutes: 165,
    age_rating: 'U',
    rating: 8.9,
    featured: true,
    status: 'PUBLISHED',
    genres: ['Action', 'Drama', 'Classic'],
    cast: 'Superstar Rajinikanth, Nagma, Raghuvaran, Janagaraj',
    director: 'Suresh Krissna',
    music: 'Deva',
    is_external: false,
    poster_url: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=600&auto=format&fit=crop',
    banner_url: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=1600&auto=format&fit=crop',
    stream_url: 'https://www.youtube.com/watch?v=mDGB8YqJ2l8'
  },
  {
    content_id: 16,
    title: 'Night of the Living Dead (Full Movie)',
    description: 'The complete uncut 96-minute legendary horror feature film. A group of survivors barricade themselves inside a farmhouse surrounded by mysterious undead creatures.',
    content_type: 'MOVIE',
    language_id: 2,
    language_name: 'English',
    release_year: 1968,
    duration_minutes: 96,
    age_rating: 'A',
    rating: 8.6,
    featured: true,
    status: 'PUBLISHED',
    genres: ['Horror', 'Classic', 'Thriller'],
    cast: 'Duane Jones, Judith O\'Dea, Karl Hardman',
    director: 'George A. Romero',
    is_external: false,
    poster_url: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=600&auto=format&fit=crop',
    banner_url: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=1600&auto=format&fit=crop',
    stream_url: 'https://archive.org/download/night_of_the_living_dead/night_of_the_living_dead_512kb.mp4'
  },
  {
    content_id: 17,
    title: 'Charade (Full Feature Film)',
    description: 'The complete 113-minute romantic mystery thriller starring Cary Grant and Audrey Hepburn. A widow in Paris is pursued by multiple shadowy operatives seeking a hidden fortune.',
    content_type: 'MOVIE',
    language_id: 2,
    language_name: 'English',
    release_year: 1963,
    duration_minutes: 113,
    age_rating: 'U/A 13+',
    rating: 8.4,
    featured: true,
    status: 'PUBLISHED',
    genres: ['Mystery', 'Thriller', 'Romance'],
    cast: 'Cary Grant, Audrey Hepburn, Walter Matthau',
    director: 'Stanley Donen',
    music: 'Henry Mancini',
    is_external: false,
    poster_url: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=600&auto=format&fit=crop',
    banner_url: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=1600&auto=format&fit=crop',
    stream_url: 'https://archive.org/download/Charade_1963/Charade_1963_512kb.mp4'
  },
  {
    content_id: 18,
    title: 'The General (Full Movie)',
    description: 'The complete 78-minute comedy action masterpiece starring Buster Keaton. One of the greatest chase films ever made with real locomotive stunts.',
    content_type: 'MOVIE',
    language_id: 2,
    language_name: 'English',
    release_year: 1926,
    duration_minutes: 78,
    age_rating: 'U',
    rating: 8.7,
    featured: true,
    status: 'PUBLISHED',
    genres: ['Action', 'Comedy', 'Classic'],
    cast: 'Buster Keaton, Marion Mack',
    director: 'Buster Keaton, Clyde Bruckman',
    is_external: false,
    poster_url: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=600&auto=format&fit=crop',
    banner_url: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=1600&auto=format&fit=crop',
    stream_url: 'https://archive.org/download/The_General_Buster_Keaton_1926/The_General_Buster_Keaton_1926_512kb.mp4'
  }
];

const sportsEvents = [
  {
    event_id: 1,
    event_title: 'T20 Super League - Final Thriller',
    sport_name: 'Cricket',
    category: 'Cricket',
    team_one: 'Chennai Super Kings',
    team_two: 'Mumbai Indians',
    team_one_logo: 'https://api.dicebear.com/7.x/identicon/svg?seed=CSK',
    team_two_logo: 'https://api.dicebear.com/7.x/identicon/svg?seed=MI',
    score_info: 'CSK: 182/4 (18.2 ov) | Need 12 runs in 10 balls',
    event_status: 'LIVE',
    start_time: new Date().toISOString(),
    stream_url: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8',
    poster_url: 'https://images.unsplash.com/photo-1531415074868-036b107e775a?w=1200'
  },
  {
    event_id: 2,
    event_title: 'Champions Cup - Semi Final',
    sport_name: 'Football',
    category: 'Football',
    team_one: 'Real Madrid',
    team_two: 'Manchester City',
    team_one_logo: 'https://api.dicebear.com/7.x/identicon/svg?seed=RMA',
    team_two_logo: 'https://api.dicebear.com/7.x/identicon/svg?seed=MCI',
    score_info: 'RMA 2 - 1 MCI (78\')',
    event_status: 'LIVE',
    start_time: new Date().toISOString(),
    stream_url: 'https://bitdash-a.akamaihd.net/content/sintel/hls/playlist.m3u8',
    poster_url: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=1200'
  },
  {
    event_id: 3,
    event_title: 'Pro Kabaddi Grand Derby',
    sport_name: 'Kabaddi',
    category: 'Kabaddi',
    team_one: 'Tamil Thalaivas',
    team_two: 'Bengaluru Bulls',
    team_one_logo: 'https://api.dicebear.com/7.x/identicon/svg?seed=TT',
    team_two_logo: 'https://api.dicebear.com/7.x/identicon/svg?seed=BB',
    score_info: 'Tamil Thalaivas 34 - 31 Bengaluru Bulls (35\')',
    event_status: 'LIVE',
    start_time: new Date().toISOString(),
    stream_url: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8',
    poster_url: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=1200'
  },
  {
    event_id: 4,
    event_title: 'International Tennis Championship: Finals',
    sport_name: 'Tennis',
    category: 'Tennis',
    team_one: 'Carlos Alcaraz',
    team_two: 'Novak Djokovic',
    team_one_logo: 'https://api.dicebear.com/7.x/identicon/svg?seed=ALC',
    team_two_logo: 'https://api.dicebear.com/7.x/identicon/svg?seed=DJO',
    score_info: 'Match begins tomorrow at 7:30 PM IST',
    event_status: 'UPCOMING',
    start_time: new Date(Date.now() + 86400000).toISOString(),
    stream_url: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8',
    poster_url: 'https://images.unsplash.com/photo-1595435934249-5df7ed86e1c0?w=1200'
  },
  {
    event_id: 5,
    event_title: 'India vs Australia 1st ODI Trophy',
    sport_name: 'Cricket',
    category: 'Cricket',
    team_one: 'India',
    team_two: 'Australia',
    team_one_logo: 'https://api.dicebear.com/7.x/identicon/svg?seed=IND',
    team_two_logo: 'https://api.dicebear.com/7.x/identicon/svg?seed=AUS',
    score_info: 'Starts Sunday at 2:00 PM IST',
    event_status: 'UPCOMING',
    start_time: new Date(Date.now() + 259200000).toISOString(),
    stream_url: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8',
    poster_url: 'https://images.unsplash.com/photo-1531415074868-036b107e775a?w=1200'
  }
];

let users = [
  {
    user_id: 1,
    full_name: 'Admin Hotstar',
    email: 'admin@ottstream.com',
    mobile: '9876543210',
    password_hash: '$2a$10$Y1K1v0G1mYk7E/c1/BqjOOBEwP18j7O05zWlH02h9w6i9r99jO7p.',
    role: 'ADMIN',
    status: 'ACTIVE',
    avatar_url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150'
  },
  {
    user_id: 2,
    full_name: 'Demo Viewer',
    email: 'user@ottstream.com',
    mobile: '9123456780',
    password_hash: '$2a$10$Y1K1v0G1mYk7E/c1/BqjOOBEwP18j7O05zWlH02h9w6i9r99jO7p.',
    role: 'USER',
    status: 'ACTIVE',
    avatar_url: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150'
  }
];

let watchHistory = [
  {
    history_id: 1,
    user_id: 2,
    content_id: 1,
    episode_id: null,
    playback_seconds: 1420,
    duration_seconds: 4380,
    completed: false,
    content_title: 'Tears of Steel',
    poster_url: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=600&auto=format&fit=crop'
  }
];

let watchlist = [
  {
    watchlist_id: 1,
    user_id: 2,
    content_id: 2,
    content_title: 'Sintel: The Dragon Chronicles',
    poster_url: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=600&auto=format&fit=crop'
  }
];

let externalProviders = [
  {
    provider_id: 1,
    provider_name: 'Amazon Prime Video',
    provider_code: 'prime_video',
    provider_logo: 'https://upload.wikimedia.org/wikipedia/commons/f/f1/Prime_Video.png',
    website_url: 'https://www.primevideo.com',
    brand_color: '#00A8E1',
    status: 'ACTIVE'
  },
  {
    provider_id: 2,
    provider_name: 'JioHotstar',
    provider_code: 'jiohotstar',
    provider_logo: 'https://upload.wikimedia.org/wikipedia/commons/1/1e/Disney%2B_Hotstar_logo.svg',
    website_url: 'https://www.hotstar.com',
    brand_color: '#1F80E0',
    status: 'ACTIVE'
  },
  {
    provider_id: 3,
    provider_name: 'Netflix',
    provider_code: 'netflix',
    provider_logo: 'https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg',
    website_url: 'https://www.netflix.com',
    brand_color: '#E50914',
    status: 'ACTIVE'
  },
  {
    provider_id: 4,
    provider_name: 'ZEE5',
    provider_code: 'zee5',
    provider_logo: 'https://upload.wikimedia.org/wikipedia/commons/5/5a/Zee5-official-logo.jpeg',
    website_url: 'https://www.zee5.com',
    brand_color: '#8230C6',
    status: 'ACTIVE'
  },
  {
    provider_id: 5,
    provider_name: 'SonyLIV',
    provider_code: 'sonyliv',
    provider_logo: 'https://upload.wikimedia.org/wikipedia/commons/9/91/Sony_LIV_Logo.png',
    website_url: 'https://www.sonyliv.com',
    brand_color: '#111111',
    status: 'ACTIVE'
  },
  {
    provider_id: 6,
    provider_name: 'JioCinema',
    provider_code: 'jiocinema',
    provider_logo: 'https://upload.wikimedia.org/wikipedia/commons/e/ea/JioCinema_logo.svg',
    website_url: 'https://www.jiocinema.com',
    brand_color: '#D9008D',
    status: 'ACTIVE'
  }
];

let externalMovieLinks = [
  {
    link_id: 1,
    content_id: 8,
    movie_title: 'Jailer 2',
    provider_id: 1,
    provider_name: 'Amazon Prime Video',
    provider_code: 'prime_video',
    provider_logo: 'https://upload.wikimedia.org/wikipedia/commons/f/f1/Prime_Video.png',
    brand_color: '#00A8E1',
    external_movie_url: 'https://www.primevideo.com/detail/Jailer/',
    availability_status: 'COMING_SOON',
    badge_text: 'Watch on Amazon Prime',
    notes: 'Official Streaming Partner: Amazon Prime Video. Requires valid Prime Video subscription.',
    created_at: new Date().toISOString()
  },
  {
    link_id: 2,
    content_id: 10,
    movie_title: 'Leo',
    provider_id: 3,
    provider_name: 'Netflix',
    provider_code: 'netflix',
    provider_logo: 'https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg',
    brand_color: '#E50914',
    external_movie_url: 'https://www.netflix.com/title/81639912',
    availability_status: 'AVAILABLE',
    badge_text: 'Watch on Netflix',
    notes: 'Official Streaming Partner: Netflix.',
    created_at: new Date().toISOString()
  },
  {
    link_id: 3,
    content_id: 9,
    movie_title: 'Jailer',
    provider_id: 1,
    provider_name: 'Amazon Prime Video',
    provider_code: 'prime_video',
    provider_logo: 'https://upload.wikimedia.org/wikipedia/commons/f/f1/Prime_Video.png',
    brand_color: '#00A8E1',
    external_movie_url: 'https://www.primevideo.com/detail/Jailer/',
    availability_status: 'AVAILABLE',
    badge_text: 'Watch on Amazon Prime',
    notes: 'Official Streaming Partner: Amazon Prime Video.',
    created_at: new Date().toISOString()
  },
  {
    link_id: 4,
    content_id: 11,
    movie_title: 'Vikram',
    provider_id: 2,
    provider_name: 'JioHotstar',
    provider_code: 'jiohotstar',
    provider_logo: 'https://upload.wikimedia.org/wikipedia/commons/1/1e/Disney%2B_Hotstar_logo.svg',
    brand_color: '#1F80E0',
    external_movie_url: 'https://www.hotstar.com/movies/vikram/1260105342',
    availability_status: 'AVAILABLE',
    badge_text: 'Watch on JioHotstar',
    notes: 'Official Streaming Partner: JioHotstar (Disney+ Hotstar).',
    created_at: new Date().toISOString()
  },
  {
    link_id: 5,
    content_id: 12,
    movie_title: 'Brahmastra Part One: Shiva',
    provider_id: 2,
    provider_name: 'JioHotstar',
    provider_code: 'jiohotstar',
    provider_logo: 'https://upload.wikimedia.org/wikipedia/commons/1/1e/Disney%2B_Hotstar_logo.svg',
    brand_color: '#1F80E0',
    external_movie_url: 'https://www.hotstar.com/movies/brahmastra-part-one-shiva/1260110227',
    availability_status: 'AVAILABLE',
    badge_text: 'Watch on JioHotstar',
    notes: 'Official Streaming Partner: JioHotstar (Disney+ Hotstar).',
    created_at: new Date().toISOString()
  }
];

module.exports = {
  genres,
  languages,
  banners,
  contents,
  sportsEvents,
  users,
  watchHistory,
  watchlist,
  externalProviders,
  externalMovieLinks
};
