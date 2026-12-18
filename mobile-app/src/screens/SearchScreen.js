import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  Image,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  ScrollView
} from 'react-native';
import { Search } from 'lucide-react-native';
import { apiClient } from '../api/apiClient';

const LANGS = [
  { code: '', label: 'All' },
  { code: 'ta', label: 'Tamil' },
  { code: 'te', label: 'Telugu' },
  { code: 'kn', label: 'Kannada' },
  { code: 'ml', label: 'Malayalam' },
  { code: 'hi', label: 'Hindi' },
  { code: 'en', label: 'English' }
];

const FALLBACK_STREAM = 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8';
const FALLBACK_POSTER = 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=500';

export default function SearchScreen({ navigation }) {
  const [query, setQuery] = useState('');
  const [lang, setLang] = useState('');
  const [results, setResults] = useState([]);
  const [sources, setSources] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  const runSearch = async (text = query, language = lang) => {
    const q = String(text || '').trim();
    if (!q) {
      setResults([]);
      setSearched(false);
      return;
    }
    setLoading(true);
    setSearched(true);
    try {
      const res = await apiClient.searchFreeWatch(q, language || undefined);
      if (res?.success) {
        setResults(res.data || []);
        setSources(res.sources || []);
      } else {
        setResults([]);
        setSources([]);
      }
    } catch (e) {
      setResults([]);
    } finally {
      setLoading(false);
    }
  };

  const openItem = (item) => {
    const stream = item.stream_url || FALLBACK_STREAM;
    navigation.navigate('Player', {
      streamUrl: stream,
      title: item.title,
      contentId: item.id,
      description: item.description,
      posterUrl: item.poster_url,
      rating: item.rating || 7.5,
      language: item.language,
      source: item.source,
      isFree: true,
      externalUrl: !item.stream_url ? item.watch_url : null
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Search Free Movies</Text>
      <Text style={styles.sub}>Archive · YouTube · TMDB free APIs</Text>

      <View style={styles.inputContainer}>
        <Search color="#888" size={18} />
        <TextInput
          placeholder="Tamil, Hindi, English free movies..."
          placeholderTextColor="#666"
          value={query}
          onChangeText={setQuery}
          onSubmitEditing={() => runSearch()}
          returnKeyType="search"
          style={styles.input}
        />
        <TouchableOpacity style={styles.goBtn} onPress={() => runSearch()}>
          <Text style={styles.goText}>Go</Text>
        </TouchableOpacity>
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chips}>
        {LANGS.map((l) => (
          <TouchableOpacity
            key={l.code || 'all'}
            style={[styles.chip, lang === l.code && styles.chipOn]}
            onPress={() => {
              setLang(l.code);
              if (query.trim()) runSearch(query, l.code);
            }}
          >
            <Text style={[styles.chipText, lang === l.code && styles.chipTextOn]}>{l.label}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {sources.length > 0 && (
        <Text style={styles.sources}>Sources: {sources.join(' · ')}</Text>
      )}

      {loading ? (
        <ActivityIndicator color="#00ed82" style={{ marginTop: 40 }} />
      ) : (
        <FlatList
          data={results}
          keyExtractor={(item) => String(item.id)}
          ListEmptyComponent={
            searched ? (
              <Text style={styles.empty}>No free movies found. Try another title.</Text>
            ) : (
              <Text style={styles.empty}>Search any movie — free Archive / YouTube / TMDB results.</Text>
            )
          }
          renderItem={({ item }) => (
            <TouchableOpacity style={styles.item} onPress={() => openItem(item)}>
              <Image
                source={{ uri: item.poster_url || FALLBACK_POSTER }}
                style={styles.thumb}
              />
              <View style={{ flex: 1 }}>
                <Text style={styles.title} numberOfLines={2}>{item.title}</Text>
                <Text style={styles.type}>
                  {item.stream_url ? '▶ FREE PLAY' : 'FREE LINK'} · {item.source || 'API'}
                </Text>
                <Text style={styles.meta} numberOfLines={1}>
                  {item.year || '—'} · {item.language || item.language_code || 'Multi'}
                </Text>
              </View>
            </TouchableOpacity>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0f1014', paddingHorizontal: 16, paddingTop: 40 },
  header: { color: '#fff', fontSize: 22, fontWeight: '900' },
  sub: { color: '#64748b', fontSize: 11, marginBottom: 12, marginTop: 2 },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: '#1c1f28',
    paddingHorizontal: 14,
    borderRadius: 25,
    height: 46,
    marginBottom: 12
  },
  input: { flex: 1, color: '#fff', fontSize: 13 },
  goBtn: { backgroundColor: '#00ed82', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 16 },
  goText: { color: '#000', fontWeight: '900', fontSize: 12 },
  chips: { maxHeight: 40, marginBottom: 8 },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    backgroundColor: '#1c1f28',
    borderWidth: 1,
    borderColor: '#333',
    marginRight: 8
  },
  chipOn: { backgroundColor: '#00ed82', borderColor: '#00ed82' },
  chipText: { color: '#bbb', fontSize: 11, fontWeight: '700' },
  chipTextOn: { color: '#000' },
  sources: { color: '#64748b', fontSize: 10, marginBottom: 8 },
  empty: { color: '#64748b', textAlign: 'center', marginTop: 40, fontSize: 13 },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#1c1f28'
  },
  thumb: { width: 50, height: 70, borderRadius: 6, backgroundColor: '#222' },
  title: { color: '#fff', fontSize: 13, fontWeight: '700' },
  type: { color: '#00ed82', fontSize: 11, marginTop: 2, fontWeight: '700' },
  meta: { color: '#64748b', fontSize: 10, marginTop: 2 }
});
