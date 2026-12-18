import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Linking } from 'react-native';
import { ExternalLink, ShieldCheck, Star, Info } from 'lucide-react-native';
import MXPlayer from '../components/MXPlayer';

export default function PlayerScreen({ route, navigation }) {
  const {
    streamUrl = 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8',
    title = 'Streaming Media',
    contentId,
    description,
    director,
    cast,
    primaryProvider,
    externalUrl,
    posterUrl,
    rating = 8.5,
    language,
    source,
    isFree = true
  } = route.params || {};

  const handleOpenExternal = async () => {
    const url = externalUrl || 'https://www.primevideo.com/';
    try {
      await Linking.openURL(url);
    } catch (e) {
      console.warn('Could not open external URL', e);
    }
  };

  const isExternalMovie = !!primaryProvider || !!externalUrl || String(title || '').toLowerCase().includes('jailer');

  return (
    <View style={styles.container}>
      <MXPlayer
        streamUrl={streamUrl}
        title={title}
        posterUrl={posterUrl}
        onBack={() => navigation.goBack()}
        navigation={navigation}
      />

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.detailsContainer}>
          <View style={styles.tagRow}>
            {isExternalMovie ? (
              <View style={[styles.badge, { backgroundColor: '#00A8E1' }]}>
                <Text style={styles.badgeText}>{String(primaryProvider || 'PARTNER').toUpperCase()}</Text>
              </View>
            ) : (
              <View style={styles.badge}>
                <Text style={styles.badgeText}>100% FREE · MX PLAYER STYLE</Text>
              </View>
            )}
            <View style={styles.ratingBadge}>
              <Star color="#ffb703" size={12} fill="#ffb703" />
              <Text style={styles.ratingText}>{rating}</Text>
            </View>
            {language ? (
              <View style={styles.langBadge}>
                <Text style={styles.langText}>{language}</Text>
              </View>
            ) : null}
          </View>

          <Text style={styles.movieTitle}>{title}</Text>
          {source ? <Text style={styles.sourceText}>Source: {source}</Text> : null}

          {isExternalMovie && (
            <View style={styles.providerCard}>
              <View style={styles.providerHeader}>
                <ShieldCheck color="#00A8E1" size={16} />
                <Text style={styles.providerHeaderTitle}>Official Streaming Partner</Text>
              </View>
              <TouchableOpacity style={styles.watchPrimeBtn} onPress={handleOpenExternal}>
                <Text style={styles.watchPrimeBtnText}>Watch on {primaryProvider || 'Partner'}</Text>
                <ExternalLink color="#fff" size={16} />
              </TouchableOpacity>
              <View style={styles.disclaimerBox}>
                <Info color="#00A8E1" size={14} style={{ marginTop: 2 }} />
                <Text style={styles.disclaimerText}>
                  Opens the official partner page. StreamStar does not bypass DRM.
                </Text>
              </View>
            </View>
          )}

          <View style={styles.tipsCard}>
            <Text style={styles.tipsTitle}>MX Player gestures</Text>
            <Text style={styles.tipsText}>• Double-tap left / right → ±10 seconds</Text>
            <Text style={styles.tipsText}>• Swipe up/down left → brightness</Text>
            <Text style={styles.tipsText}>• Swipe up/down right → volume</Text>
            <Text style={styles.tipsText}>• Cast TV → play this movie on Smart TV browser</Text>
          </View>

          <Text style={styles.description}>
            {description || 'High-definition adaptive free stream with MX Player–style controls.'}
          </Text>

          {director ? (
            <View style={styles.crewCard}>
              <Text style={styles.crewText}>
                <Text style={styles.crewLabel}>Director: </Text>{director}
              </Text>
              {cast ? (
                <Text style={styles.crewText}>
                  <Text style={styles.crewLabel}>Cast: </Text>{cast}
                </Text>
              ) : null}
            </View>
          ) : null}

          {contentId ? (
            <Text style={styles.metaId}>ID · {contentId} {isFree ? '· Free' : ''}</Text>
          ) : null}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0f1014' },
  scrollContent: { paddingBottom: 40 },
  detailsContainer: { padding: 16 },
  tagRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 8, flexWrap: 'wrap' },
  badge: { backgroundColor: '#00ed82', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 4 },
  badgeText: { color: '#000', fontSize: 10, fontWeight: '900' },
  ratingBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: '#1f2029',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 4
  },
  ratingText: { color: '#fff', fontSize: 11, fontWeight: '700' },
  langBadge: { backgroundColor: '#1f2937', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 4 },
  langText: { color: '#94a3b8', fontSize: 10, fontWeight: '700' },
  movieTitle: { color: '#fff', fontSize: 22, fontWeight: '900', marginBottom: 4 },
  sourceText: { color: '#64748b', fontSize: 11, marginBottom: 12 },
  providerCard: {
    backgroundColor: '#0a192f',
    borderColor: 'rgba(0, 168, 225, 0.4)',
    borderWidth: 1,
    borderRadius: 16,
    padding: 14,
    marginBottom: 16
  },
  providerHeader: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 10 },
  providerHeaderTitle: { color: '#00A8E1', fontSize: 11, fontWeight: '800', textTransform: 'uppercase' },
  watchPrimeBtn: {
    backgroundColor: '#00A8E1',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 12,
    borderRadius: 24,
    marginBottom: 10
  },
  watchPrimeBtnText: { color: '#fff', fontSize: 14, fontWeight: '800' },
  disclaimerBox: { flexDirection: 'row', gap: 6, backgroundColor: 'rgba(0,0,0,0.4)', padding: 10, borderRadius: 8 },
  disclaimerText: { color: '#94a3b8', fontSize: 10, flex: 1, lineHeight: 14 },
  tipsCard: {
    backgroundColor: '#181924',
    borderRadius: 12,
    padding: 12,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: 'rgba(0,237,130,0.2)'
  },
  tipsTitle: { color: '#00ed82', fontWeight: '900', marginBottom: 6, fontSize: 12 },
  tipsText: { color: '#cbd5e1', fontSize: 12, lineHeight: 18 },
  description: { color: '#cbd5e1', fontSize: 13, lineHeight: 19, marginBottom: 16 },
  crewCard: { backgroundColor: '#181924', padding: 12, borderRadius: 12, gap: 4 },
  crewText: { color: '#e2e8f0', fontSize: 12 },
  crewLabel: { color: '#94a3b8', fontWeight: '700' },
  metaId: { color: '#475569', fontSize: 10, marginTop: 12 }
});
