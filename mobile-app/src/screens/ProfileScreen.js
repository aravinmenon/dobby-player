import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { Bookmark, Clock, Settings, LogOut } from 'lucide-react-native';

export default function ProfileScreen() {
  return (
    <View style={styles.container}>
      {/* Profile Header */}
      <View style={styles.userCard}>
        <Image
          source={{ uri: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150' }}
          style={styles.avatar}
        />
        <View>
          <Text style={styles.name}>Demo Viewer</Text>
          <Text style={styles.badge}>100% FREE OTT ACCESS</Text>
          <Text style={styles.email}>user@ottstream.com</Text>
        </View>
      </View>

      {/* Menu Options */}
      <View style={styles.menu}>
        <TouchableOpacity style={styles.menuItem}>
          <Bookmark color="#00ed82" size={18} />
          <Text style={styles.menuText}>My Watchlist</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.menuItem}>
          <Clock color="#1f80e0" size={18} />
          <Text style={styles.menuText}>Watch History & Continue Watching</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.menuItem}>
          <Settings color="#aaa" size={18} />
          <Text style={styles.menuText}>Video Quality & Parental Controls</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.logoutBtn}>
        <LogOut color="#ff4d4f" size={16} />
        <Text style={styles.logoutText}>Sign Out</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0f1014', paddingHorizontal: 16, paddingTop: 40 },
  userCard: { flexDirection: 'row', alignItems: 'center', gap: 14, backgroundColor: '#161822', padding: 16, borderRadius: 16, marginBottom: 20 },
  avatar: { width: 56, height: 56, borderRadius: 28, borderWidth: 2, borderColor: '#00ed82' },
  name: { color: '#fff', fontSize: 16, fontWeight: '800' },
  badge: { color: '#00ed82', fontSize: 9, fontWeight: '900', marginTop: 2 },
  email: { color: '#888', fontSize: 11, marginTop: 2 },
  menu: { backgroundColor: '#161822', borderRadius: 16, overflow: 'hidden' },
  menuItem: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 16, borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.06)' },
  menuText: { color: '#eee', fontSize: 13, fontWeight: '600' },
  logoutBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, marginTop: 24, padding: 14 }
});
