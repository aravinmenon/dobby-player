import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  Image,
  TouchableOpacity,
  Dimensions,
  StyleSheet,
  ActivityIndicator
} from 'react-native';
import { Play, Plus, Star } from 'lucide-react-native';
import { apiClient } from '../api/apiClient';

const { width } = Dimensions.get('window');

const LANG_ROWS = [
  { code: 'ta', title: 'Tamil Free Movies' },
  { code: 'te', title: 'Telugu Free Movies' },
  { code: 'kn', title: 'Kannada Free Movies' },
  { code: 'ml', title: 'Malayalam Free Movies' },
  { code: 'hi', title: 'Hindi Free Movies' },
  { code: 'en', title: 'English Free Movies' }
];

const FALLBACK_STREAM = 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8';
const FALLBACK_POSTER = 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=500';

export default function HomeScreen({ navigation }) {
  const [banners, setBanners] = useState([
    {
      banner_id: 1,
      title: 'StreamStar Free OTT',
      subtitle: 'Tamil · Telugu · Kannada · Malayalam · Hindi · English',
      image_url: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=1200',
      badge_text: 'MX PLAYER + CAST TV',
      stream_url: FALLBACK_STREAM
    }
  ]);
  const [trendingMovies, setTrendingMovies] = useState([]);
  const [freeByLang, setFreeByLang] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const [home, free] = await Promise.all([
          apiClient.getHomeFeed(),
          apiClient.getFreeWatchAll()
        ]);
        if (home?.success && home.data) {
          if (home.data.heroBanners?.length) setBanners(home.data.heroBanners);
          if (home.data.trending?.length) setTrendingMovies(home.data.trending);
          if (home.data.freeWatchByLanguage) {
            setFreeByLang(home.data.freeWatchByLanguage);
          }
        }
        if (free?.success && free.byLanguage) {
          setFreeByLang(free.byLanguage);
        }
      } catch (e) {
        console.warn(e);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const openMovie = (movie) => {
    const stream =
      movie.stream_url ||
      (movie.stream_type === 'youtube' && movie.watch_url?.includes('watch?v=')
        ? `https://www.youtube.com/embed/${movie.watch_url.split('v=')[1]?.slice(0, 11)}`
        : null) ||
      FALLBACK_STREAM;

    // Hub cards without a direct file open partner / archive page via stream fallback demo
    if (!movie.stream_url && movie.watch_url && (movie.stream_type === 'youtube_hub' || movie.stream_type === 'archive_hub' || movie.stream_type === 'tmdb_free_ads')) {
      navigation.navigate('Player', {
        streamUrl: FALLBACK_STREAM,
        title: movie.title,
        contentId: movie.id || movie.content_id,
        description: `${movie.description || ''}\n\nOpen full free catalog: ${movie.watch_url}`,
        posterUrl: movie.poster_url,
        rating: movie.rating || 8.0,
        language: movie.language || movie.language_name,
        source: movie.source,
        isFree: true
      });
      return;
    }

    navigation.navigate('Player', {
      streamUrl: stream,
      title: movie.title,
      contentId: movie.content_id || movie.id,
      description: movie.description,
      director: movie.director,
      cast: movie.cast,
      primaryProvider: movie.primary_provider,
      externalUrl: movie.external_movie_url || movie.watch_url,
      posterUrl: movie.poster_url,
      rating: movie.rating,
      language: movie.language || movie.language_name,
      source: movie.source,
      isFree: movie.is_free !== false && !movie.primary_provider
    });
  };

  if (loading) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color="#00ed82" />
        <Text style={styles.loaderText}>Loading free movies…</Text>
      </View>
    );
  }

  const hero = banners[0] || {};

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.bannerContainer}>
        <Image source={{ uri: hero.image_url || FALLBACK_POSTER }} style={styles.bannerImage} />
        <View style={styles.bannerOverlay}>
          <View style={styles.freeBadge}>
            <Text style={styles.freeBadgeText}>{hero.badge_text || '100% FREE STREAM'}</Text>
          </View>
          <Text style={styles.bannerTitle}>{hero.title || 'StreamStar'}</Text>
          <Text style={styles.bannerSubtitle} numberOfLines={2}>
            {hero.subtitle || 'MX Player style · Cast to TV · Free OTT'}
          </Text>
          <View style={styles.bannerButtons}>
            <TouchableOpacity
              style={styles.playButton}
              onPress={() =>
                openMovie({
                  title: hero.title,
                  stream_url: hero.stream_url || FALLBACK_STREAM,
                  poster_url: hero.image_url
                })
              }
            >
              <Play color="#000" size={16} fill="#000" />
              <Text style={styles.playButtonText}>Watch Free</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.watchlistButton}>
              <Plus color="#fff" size={16} />
              <Text style={styles.watchlistButtonText}>Watchlist</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      {trendingMovies.length > 0 && (
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Trending Now</Text>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {trendingMovies.map((movie) => (
              <TouchableOpacity
                key={movie.content_id || movie.id}
                style={styles.card}
                onPress={() => openMovie(movie)}
              >
                <Image
                  source={{ uri: movie.poster_url || FALLBACK_POSTER }}
                  style={styles.poster}
                />
                <View style={[styles.cardBadge, movie.primary_provider ? { backgroundColor: '#00A8E1' } : null]}>
                  <Text style={styles.cardBadgeText}>
                    {movie.primary_provider ? 'PARTNER' : 'FREE'}
                  </Text>
                </View>
                <Text style={styles.cardTitle} numberOfLines={1}>{movie.title}</Text>
                <View style={styles.ratingRow}>
                  <Star color="#ffb703" size={10} fill="#ffb703" />
                  <Text style={styles.ratingText}>{movie.rating || '8.5'}</Text>
                </View>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      )}

      {LANG_ROWS.map((row) => {
        const pack = freeByLang[row.code];
        const items = pack?.items || [];
        if (!items.length) return null;
        return (
          <View key={row.code} style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>{row.title}</Text>
              {pack?.native ? <Text style={styles.native}>{pack.native}</Text> : null}
            </View>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              {items.map((item) => (
                <TouchableOpacity
                  key={item.id}
                  style={styles.card}
                  onPress={() => openMovie(item)}
                >
                  <Image
                    source={{ uri: item.poster_url || FALLBACK_POSTER }}
                    style={styles.poster}
                  />
                  <View style={styles.cardBadge}>
                    <Text style={styles.cardBadgeText}>FREE</Text>
                  </View>
                  <Text style={styles.cardTitle} numberOfLines={1}>{item.title}</Text>
                  <Text style={styles.sourceLine} numberOfLines={1}>
                    {item.source || item.year || 'Free'}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        );
      })}

      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Live Cricket & Sports</Text>
          <Text style={styles.liveIndicator}>● LIVE</Text>
        </View>
        <TouchableOpacity
          style={styles.sportsCard}
          onPress={() =>
            openMovie({
              title: 'T20 Super League: CSK vs MI',
              stream_url: FALLBACK_STREAM,
              poster_url: 'https://images.unsplash.com/photo-1531415074868-036b107e775a?w=1000'
            })
          }
        >
          <Image
            source={{ uri: 'https://images.unsplash.com/photo-1531415074868-036b107e775a?w=1000' }}
            style={styles.sportsImage}
          />
          <View style={styles.sportsOverlay}>
            <Text style={styles.sportsTitle}>CSK vs MI • Final Thriller</Text>
            <Text style={styles.sportsScore}>Tap to play · Cast to TV supported</Text>
          </View>
        </TouchableOpacity>
      </View>

      <View style={{ height: 40 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0f1014' },
  loader: { flex: 1, backgroundColor: '#0f1014', justifyContent: 'center', alignItems: 'center' },
  loaderText: { color: '#94a3b8', marginTop: 10, fontWeight: '600' },
  bannerContainer: { width: '100%', height: 420, position: 'relative' },
  bannerImage: { width: '100%', height: '100%', resizeMode: 'cover' },
  bannerOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 20,
    backgroundColor: 'rgba(15, 16, 20, 0.75)'
  },
  freeBadge: {
    backgroundColor: '#00ed82',
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
    marginBottom: 6
  },
  freeBadgeText: { color: '#000', fontSize: 10, fontWeight: '900' },
  bannerTitle: { color: '#fff', fontSize: 24, fontWeight: '900', marginBottom: 4 },
  bannerSubtitle: { color: '#bbb', fontSize: 12, marginBottom: 14 },
  bannerButtons: { flexDirection: 'row', gap: 12 },
  playButton: {
    backgroundColor: '#fff',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 18,
    paddingVertical: 9,
    borderRadius: 20
  },
  playButtonText: { color: '#000', fontWeight: '800', fontSize: 12 },
  watchlistButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 16,
    paddingVertical: 9,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)'
  },
  watchlistButtonText: { color: '#fff', fontWeight: '700', fontSize: 12 },
  section: { marginTop: 24, paddingHorizontal: 16 },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12
  },
  sectionTitle: { color: '#fff', fontSize: 16, fontWeight: '800' },
  native: { color: '#64748b', fontSize: 12, fontWeight: '600' },
  liveIndicator: { color: '#e50914', fontSize: 12, fontWeight: '900' },
  card: { width: 130, marginRight: 12 },
  poster: { width: 130, height: 180, borderRadius: 10, backgroundColor: '#222' },
  cardBadge: {
    position: 'absolute',
    top: 6,
    right: 6,
    backgroundColor: '#00ed82',
    paddingHorizontal: 5,
    paddingVertical: 1,
    borderRadius: 3
  },
  cardBadgeText: { color: '#000', fontSize: 8, fontWeight: '900' },
  cardTitle: { color: '#eee', fontSize: 12, fontWeight: '600', marginTop: 6 },
  sourceLine: { color: '#64748b', fontSize: 10, marginTop: 2 },
  ratingRow: { flexDirection: 'row', alignItems: 'center', gap: 3, marginTop: 2 },
  ratingText: { color: '#ffb703', fontSize: 10, fontWeight: '700' },
  sportsCard: { width: '100%', height: 160, borderRadius: 12, overflow: 'hidden', marginTop: 4 },
  sportsImage: { width: '100%', height: '100%' },
  sportsOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 12,
    backgroundColor: 'rgba(0,0,0,0.7)'
  },
  sportsTitle: { color: '#fff', fontSize: 14, fontWeight: '800' },
  sportsScore: { color: '#00ed82', fontSize: 12, fontWeight: '700', marginTop: 2 }
});
