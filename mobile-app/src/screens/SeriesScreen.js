import React, { useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { Play } from 'lucide-react-native';

export default function SeriesScreen({ navigation }) {
  const [series] = useState({
    title: 'Cyber City: Protocol 9',
    description: 'In Chennai 2075, a rogue cyber-detective uncovers an underground AI syndicate trying to overwrite civic neural networks.',
    episodes: [
      { id: '1', number: 1, title: 'Neon Shadows', duration: '45 mins' },
      { id: '2', number: 2, title: 'The Glitch Protocol', duration: '48 mins' },
      { id: '3', number: 3, title: 'Zero Day', duration: '52 mins' }
    ]
  });

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{series.title}</Text>
      <Text style={styles.desc}>{series.description}</Text>

      <Text style={styles.seasonHeader}>Season 1 • Episodes</Text>

      <FlatList
        data={series.episodes}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.episodeCard}
            onPress={() => navigation.navigate('Player', {
              streamUrl: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8',
              title: `EP ${item.number}: ${item.title}`
            })}
          >
            <View style={styles.playIcon}>
              <Play color="#000" size={12} fill="#000" />
            </View>
            <View>
              <Text style={styles.epTitle}>EP {item.number}: {item.title}</Text>
              <Text style={styles.epDuration}>{item.duration} • Free Stream</Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0f1014', paddingHorizontal: 16, paddingTop: 40 },
  title: { color: '#fff', fontSize: 22, fontWeight: '900' },
  desc: { color: '#888', fontSize: 12, marginVertical: 8, lineHeight: 18 },
  seasonHeader: { color: '#00ed82', fontSize: 14, fontWeight: '800', marginTop: 16, marginBottom: 12 },
  episodeCard: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: '#161822', padding: 12, borderRadius: 10, marginBottom: 10 },
  playIcon: { width: 32, height: 32, borderRadius: 16, backgroundColor: '#00ed82', alignItems: 'center', justifyContent: 'center' },
  epTitle: { color: '#fff', fontSize: 13, fontWeight: '700' },
  epDuration: { color: '#888', fontSize: 10, marginTop: 2 }
});
