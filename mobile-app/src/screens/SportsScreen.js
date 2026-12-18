import React, { useState } from 'react';
import { View, Text, FlatList, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { Radio, Play } from 'lucide-react-native';

export default function SportsScreen({ navigation }) {
  const [sports] = useState([
    {
      event_id: 1,
      event_title: 'T20 Super League - Final Thriller',
      sport_name: 'Cricket',
      team_one: 'CSK',
      team_two: 'MI',
      score_info: 'CSK: 182/4 (18.2 ov) | Need 12 runs',
      event_status: 'LIVE',
      poster_url: 'https://images.unsplash.com/photo-1531415074868-036b107e775a?w=1000'
    },
    {
      event_id: 2,
      event_title: 'Champions Cup - Semi Final',
      sport_name: 'Football',
      team_one: 'Real Madrid',
      team_two: 'Man City',
      score_info: 'RMA 2 - 1 MCI (78\')',
      event_status: 'LIVE',
      poster_url: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=1000'
    },
    {
      event_id: 3,
      event_title: 'Pro Kabaddi Grand Derby',
      sport_name: 'Kabaddi',
      team_one: 'Tamil Thalaivas',
      team_two: 'Bengaluru Bulls',
      score_info: 'Tamil Thalaivas 34 - 31 Bengaluru Bulls',
      event_status: 'LIVE',
      poster_url: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=1000'
    }
  ]);

  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <Text style={styles.header}>Live Sports</Text>
        <View style={styles.livePill}>
          <Radio color="#fff" size={12} />
          <Text style={styles.liveText}>STADIUM LIVE</Text>
        </View>
      </View>

      <FlatList
        data={sports}
        keyExtractor={(item) => item.event_id.toString()}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image source={{ uri: item.poster_url }} style={styles.image} />
            <View style={styles.overlay}>
              <View style={styles.badgeRow}>
                <Text style={styles.statusBadge}>{item.event_status}</Text>
                <Text style={styles.sportBadge}>{item.sport_name}</Text>
              </View>
              <Text style={styles.title}>{item.event_title}</Text>
              <Text style={styles.score}>{item.score_info}</Text>

              <TouchableOpacity
                style={styles.watchBtn}
                onPress={() => navigation.navigate('Player', {
                  streamUrl: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8',
                  title: item.event_title
                })}
              >
                <Play color="#fff" size={14} fill="#fff" />
                <Text style={styles.watchBtnText}>Watch Live Stream</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0f1014', paddingHorizontal: 16, paddingTop: 40 },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  header: { color: '#fff', fontSize: 22, fontWeight: '900' },
  livePill: { flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: '#e50914', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 12 },
  liveText: { color: '#fff', fontSize: 9, fontWeight: '900' },
  card: { height: 210, borderRadius: 14, overflow: 'hidden', marginBottom: 16, backgroundColor: '#161822' },
  image: { width: '100%', height: '100%', opacity: 0.5 },
  overlay: { position: 'absolute', bottom: 0, left: 0, right: 0, padding: 14, backgroundColor: 'rgba(15, 16, 20, 0.8)' },
  badgeRow: { flexDirection: 'row', gap: 6, marginBottom: 4 },
  statusBadge: { backgroundColor: '#e50914', color: '#fff', fontSize: 9, fontWeight: '900', paddingHorizontal: 6, paddingVertical: 1, borderRadius: 3 },
  sportBadge: { backgroundColor: 'rgba(255,255,255,0.2)', color: '#fff', fontSize: 9, fontWeight: '700', paddingHorizontal: 6, paddingVertical: 1, borderRadius: 3 },
  title: { color: '#fff', fontSize: 15, fontWeight: '800' },
  score: { color: '#ffb703', fontSize: 12, fontWeight: '700', marginVertical: 6 },
  watchBtn: { backgroundColor: '#e50914', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, paddingVertical: 8, borderRadius: 8 },
  watchBtnText: { color: '#fff', fontSize: 12, fontWeight: '800' }
});
