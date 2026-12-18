import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { Star } from 'lucide-react-native';
import { apiClient } from '../api/apiClient';

export default function MoviesScreen({ navigation }) {
  const [movies, setMovies] = useState([
    {
      content_id: 1,
      title: 'Tears of Steel',
      poster_url: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=500',
      rating: 8.8,
      genres: ['Action', 'Sci-Fi'],
      stream_url: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8'
    },
    {
      content_id: 2,
      title: 'Sintel',
      poster_url: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=500',
      rating: 8.5,
      genres: ['Animation'],
      stream_url: 'https://bitdash-a.akamaihd.net/content/sintel/hls/playlist.m3u8'
    },
    {
      content_id: 3,
      title: 'Big Buck Bunny',
      poster_url: 'https://images.unsplash.com/photo-1535083783855-76ae62b2914e?w=500',
      rating: 9.1,
      genres: ['Comedy'],
      stream_url: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8'
    },
    {
      content_id: 4,
      title: 'The Cosmic Laundromat',
      poster_url: 'https://images.unsplash.com/photo-1516331138075-f3adc1e149cd?w=500',
      rating: 8.2,
      genres: ['Sci-Fi'],
      stream_url: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8'
    }
  ]);

  useEffect(() => {
    apiClient.getMovies().then((res) => {
      if (res && res.success && res.data) {
        setMovies(res.data);
      }
    });
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Free Movies</Text>
      <Text style={styles.subHeader}>Stream top cinema titles at zero subscription cost.</Text>

      <FlatList
        data={movies}
        numColumns={3}
        keyExtractor={(item) => item.content_id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => navigation.navigate('Player', {
              streamUrl: item.stream_url || 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8',
              title: item.title
            })}
          >
            <Image source={{ uri: item.poster_url }} style={styles.poster} />
            <Text style={styles.title} numberOfLines={1}>{item.title}</Text>
            <View style={styles.ratingRow}>
              <Star color="#ffb703" size={10} fill="#ffb703" />
              <Text style={styles.ratingText}>{item.rating || '8.0'}</Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0f1014', paddingHorizontal: 12, paddingTop: 40 },
  header: { color: '#fff', fontSize: 22, fontWeight: '900' },
  subHeader: { color: '#888', fontSize: 11, marginBottom: 16 },
  card: { flex: 1 / 3, margin: 4 },
  poster: { width: '100%', height: 160, borderRadius: 8, backgroundColor: '#222' },
  title: { color: '#eee', fontSize: 11, fontWeight: '700', marginTop: 4 },
  ratingRow: { flexDirection: 'row', alignItems: 'center', gap: 3 },
  ratingText: { color: '#ffb703', fontSize: 10, fontWeight: '700' }
});
