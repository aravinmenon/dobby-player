/**
 * MX Player–style custom video controls for StreamStar
 * - Double-tap seek (±10s)
 * - Vertical swipe: left = brightness hint, right = volume
 * - Speed, lock, fullscreen, Cast to TV
 */
import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TouchableWithoutFeedback,
  Dimensions,
  Modal,
  PanResponder,
  ActivityIndicator,
  Share,
  Linking
} from 'react-native';
import { Video, ResizeMode, Audio } from 'expo-av';
import {
  ArrowLeft,
  Cast,
  Lock,
  Unlock,
  Pause,
  Play,
  RotateCcw,
  RotateCw,
  Settings,
  Maximize,
  X,
  Check,
  ExternalLink
} from 'lucide-react-native';
import { apiClient } from '../api/apiClient';

const getYouTubeId = (url = '') => {
  const m = String(url).match(/(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=))([\w-]{11})/);
  return m ? m[1] : null;
};

const SPEEDS = [0.5, 0.75, 1.0, 1.25, 1.5, 2.0];
const { width: SCREEN_W, height: SCREEN_H } = Dimensions.get('window');

const formatTime = (ms = 0) => {
  const total = Math.floor((ms || 0) / 1000);
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  if (h > 0) {
    return `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
};

export default function MXPlayer({
  streamUrl,
  title = 'StreamStar',
  posterUrl,
  onBack,
  navigation
}) {
  const videoRef = useRef(null);
  const hideTimer = useRef(null);
  const lastTap = useRef({ side: null, at: 0 });

  const [status, setStatus] = useState({});
  const [showControls, setShowControls] = useState(true);
  const [locked, setLocked] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [showSpeed, setShowSpeed] = useState(false);
  const [showCast, setShowCast] = useState(false);
  const [castCode, setCastCode] = useState(null);
  const [castLoading, setCastLoading] = useState(false);
  const [seekFlash, setSeekFlash] = useState(null); // 'left' | 'right'
  const [gestureHint, setGestureHint] = useState(null);
  const [volume, setVolume] = useState(1);
  const [brightness, setBrightness] = useState(0.7);
  const [isLandscape, setIsLandscape] = useState(false);

  const youtubeId = getYouTubeId(streamUrl);
  const playableUrl = youtubeId
    ? 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8'
    : streamUrl;

  const isPlaying = status.isPlaying;
  const position = status.positionMillis || 0;
  const duration = status.durationMillis || 1;
  const progress = Math.min(1, position / duration);

  useEffect(() => {
    Audio.setAudioModeAsync({
      playsInSilentModeIOS: true,
      staysActiveInBackground: true,
      shouldDuckAndroid: true
    }).catch(() => {});
  }, []);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.setRateAsync(speed, true).catch(() => {});
    }
  }, [speed]);

  const scheduleHide = () => {
    if (hideTimer.current) clearTimeout(hideTimer.current);
    hideTimer.current = setTimeout(() => {
      if (isPlaying && !locked) setShowControls(false);
    }, 3500);
  };

  const revealControls = () => {
    if (locked) return;
    setShowControls(true);
    scheduleHide();
  };

  const togglePlay = async () => {
    if (!videoRef.current) return;
    if (isPlaying) await videoRef.current.pauseAsync();
    else await videoRef.current.playAsync();
    revealControls();
  };

  const seekBy = async (seconds) => {
    if (!videoRef.current || !status.isLoaded) return;
    const next = Math.max(0, Math.min(duration, position + seconds * 1000));
    await videoRef.current.setPositionAsync(next);
    setSeekFlash(seconds < 0 ? 'left' : 'right');
    setTimeout(() => setSeekFlash(null), 600);
  };

  const onSeekBarPress = async (evt) => {
    if (!videoRef.current || !status.isLoaded) return;
    const x = evt.nativeEvent.locationX;
    const barWidth = SCREEN_W - 48;
    const ratio = Math.max(0, Math.min(1, x / barWidth));
    await videoRef.current.setPositionAsync(ratio * duration);
  };

  const handleDoubleTapZone = (side) => {
    const now = Date.now();
    if (lastTap.current.side === side && now - lastTap.current.at < 280) {
      seekBy(side === 'left' ? -10 : 10);
      lastTap.current = { side: null, at: 0 };
    } else {
      lastTap.current = { side, at: now };
      if (!locked) {
        setShowControls((v) => !v);
        if (!showControls) scheduleHide();
      }
    }
  };

  const panResponder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_, g) => Math.abs(g.dy) > 12 && Math.abs(g.dy) > Math.abs(g.dx),
      onPanResponderMove: (evt, g) => {
        if (locked) return;
        const x = evt.nativeEvent.locationX;
        const delta = -g.dy / 220;
        if (x < SCREEN_W / 2) {
          const next = Math.max(0.1, Math.min(1, brightness + delta * 0.05));
          setBrightness(next);
          setGestureHint({ type: 'brightness', value: Math.round(next * 100) });
        } else {
          const next = Math.max(0, Math.min(1, volume + delta * 0.05));
          setVolume(next);
          if (videoRef.current) videoRef.current.setVolumeAsync(next).catch(() => {});
          setGestureHint({ type: 'volume', value: Math.round(next * 100) });
        }
      },
      onPanResponderRelease: () => {
        setTimeout(() => setGestureHint(null), 500);
      }
    })
  ).current;

  const startCast = async () => {
    setCastLoading(true);
    setShowCast(true);
    try {
      const res = await apiClient.createCastSession({
        stream_url: playableUrl,
        title,
        poster_url: posterUrl,
        position_seconds: Math.floor(position / 1000)
      });
      if (res?.success) {
        setCastCode(res.data.code);
      } else {
        setCastCode('ERROR');
      }
    } catch (e) {
      setCastCode('ERROR');
    } finally {
      setCastLoading(false);
    }
  };

  const shareCast = async () => {
    if (!castCode || castCode === 'ERROR') return;
    const url = `http://YOUR_PC_IP:5173/cast/${castCode}`;
    await Share.share({
      message: `StreamStar Cast Code: ${castCode}\nOpen on TV browser: ${url}\nOr open website → Cast TV and enter code.`
    });
  };

  const endCast = async () => {
    if (castCode && castCode !== 'ERROR') {
      await apiClient.endCastSession(castCode).catch(() => {});
    }
    setCastCode(null);
    setShowCast(false);
  };

  const toggleLandscape = () => {
    setIsLandscape((v) => !v);
  };

  return (
    <View style={[styles.root, isLandscape && styles.rootLandscape]}>
      <View style={[styles.playerBox, isLandscape && styles.playerBoxLandscape]} {...panResponder.panHandlers}>
        <Video
          ref={videoRef}
          style={styles.video}
          source={{ uri: playableUrl }}
          resizeMode={ResizeMode.CONTAIN}
          shouldPlay={!youtubeId}
          isLooping={false}
          volume={volume}
          onPlaybackStatusUpdate={setStatus}
          posterSource={posterUrl ? { uri: posterUrl } : undefined}
          usePoster={!!posterUrl}
        />

        {youtubeId && (
          <View style={styles.ytOverlay}>
            <Text style={styles.ytTitle}>YouTube free title</Text>
            <Text style={styles.ytSub}>Open in YouTube app for full playback</Text>
            <TouchableOpacity
              style={styles.ytBtn}
              onPress={() => Linking.openURL(`https://www.youtube.com/watch?v=${youtubeId}`)}
            >
              <ExternalLink color="#000" size={16} />
              <Text style={styles.ytBtnText}>Open YouTube</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Dim overlay for brightness gesture visual */}
        <View pointerEvents="none" style={[styles.brightnessOverlay, { opacity: 1 - brightness }]} />

        {/* Double-tap zones */}
        <View style={styles.tapRow} pointerEvents="box-none">
          <TouchableWithoutFeedback onPress={() => handleDoubleTapZone('left')}>
            <View style={styles.tapZone}>
              {seekFlash === 'left' && (
                <View style={styles.seekFlash}>
                  <RotateCcw color="#fff" size={28} />
                  <Text style={styles.seekFlashText}>-10s</Text>
                </View>
              )}
            </View>
          </TouchableWithoutFeedback>
          <TouchableWithoutFeedback onPress={() => handleDoubleTapZone('right')}>
            <View style={styles.tapZone}>
              {seekFlash === 'right' && (
                <View style={styles.seekFlash}>
                  <RotateCw color="#fff" size={28} />
                  <Text style={styles.seekFlashText}>+10s</Text>
                </View>
              )}
            </View>
          </TouchableWithoutFeedback>
        </View>

        {gestureHint && (
          <View style={styles.gestureHint}>
            <Text style={styles.gestureHintText}>
              {gestureHint.type === 'brightness' ? '☀ Brightness' : '🔊 Volume'} {gestureHint.value}%
            </Text>
          </View>
        )}

        {locked && (
          <TouchableOpacity style={styles.lockCenter} onPress={() => setLocked(false)}>
            <Unlock color="#fff" size={28} />
            <Text style={styles.lockText}>Tap to unlock</Text>
          </TouchableOpacity>
        )}

        {showControls && !locked && (
          <View style={styles.controls}>
            <View style={styles.topBar}>
              <TouchableOpacity onPress={onBack} style={styles.iconBtn}>
                <ArrowLeft color="#fff" size={22} />
              </TouchableOpacity>
              <Text style={styles.title} numberOfLines={1}>{title}</Text>
              <TouchableOpacity onPress={startCast} style={styles.iconBtn}>
                <Cast color="#00ed82" size={22} />
              </TouchableOpacity>
            </View>

            <View style={styles.centerRow}>
              <TouchableOpacity onPress={() => seekBy(-10)} style={styles.iconBtnLg}>
                <RotateCcw color="#fff" size={26} />
              </TouchableOpacity>
              <TouchableOpacity onPress={togglePlay} style={styles.playBtn}>
                {isPlaying ? <Pause color="#000" size={28} fill="#000" /> : <Play color="#000" size={28} fill="#000" />}
              </TouchableOpacity>
              <TouchableOpacity onPress={() => seekBy(10)} style={styles.iconBtnLg}>
                <RotateCw color="#fff" size={26} />
              </TouchableOpacity>
            </View>

            <View style={styles.bottomBar}>
              <Text style={styles.time}>{formatTime(position)}</Text>
              <TouchableWithoutFeedback onPress={onSeekBarPress}>
                <View style={styles.seekTrack}>
                  <View style={[styles.seekFill, { width: `${progress * 100}%` }]} />
                  <View style={[styles.seekKnob, { left: `${progress * 100}%` }]} />
                </View>
              </TouchableWithoutFeedback>
              <Text style={styles.time}>{formatTime(duration)}</Text>
            </View>

            <View style={styles.toolRow}>
              <TouchableOpacity onPress={() => setLocked(true)} style={styles.toolBtn}>
                <Lock color="#fff" size={16} />
                <Text style={styles.toolLabel}>Lock</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => setShowSpeed(true)} style={styles.toolBtn}>
                <Settings color="#fff" size={16} />
                <Text style={styles.toolLabel}>{speed}x</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={startCast} style={styles.toolBtn}>
                <Cast color="#00ed82" size={16} />
                <Text style={[styles.toolLabel, { color: '#00ed82' }]}>Cast TV</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={toggleLandscape} style={styles.toolBtn}>
                <Maximize color="#fff" size={16} />
                <Text style={styles.toolLabel}>Full</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}

        {!status.isLoaded && (
          <View style={styles.loading}>
            <ActivityIndicator size="large" color="#00ed82" />
          </View>
        )}
      </View>

      {/* Speed modal */}
      <Modal visible={showSpeed} transparent animationType="fade" onRequestClose={() => setShowSpeed(false)}>
        <TouchableOpacity style={styles.modalBackdrop} activeOpacity={1} onPress={() => setShowSpeed(false)}>
          <View style={styles.sheet}>
            <Text style={styles.sheetTitle}>Playback Speed</Text>
            {SPEEDS.map((s) => (
              <TouchableOpacity
                key={s}
                style={styles.sheetRow}
                onPress={() => {
                  setSpeed(s);
                  setShowSpeed(false);
                }}
              >
                <Text style={styles.sheetRowText}>{s}x</Text>
                {speed === s && <Check color="#00ed82" size={18} />}
              </TouchableOpacity>
            ))}
          </View>
        </TouchableOpacity>
      </Modal>

      {/* Cast to TV modal */}
      <Modal visible={showCast} transparent animationType="slide" onRequestClose={endCast}>
        <View style={styles.modalBackdrop}>
          <View style={styles.castSheet}>
            <View style={styles.castHeader}>
              <Text style={styles.sheetTitle}>Cast to TV</Text>
              <TouchableOpacity onPress={endCast}><X color="#fff" size={22} /></TouchableOpacity>
            </View>
            {castLoading ? (
              <ActivityIndicator color="#00ed82" size="large" />
            ) : castCode && castCode !== 'ERROR' ? (
              <>
                <Text style={styles.castHint}>Open StreamStar on your Smart TV browser and enter this code:</Text>
                <Text style={styles.castCode}>{castCode}</Text>
                <Text style={styles.castUrl}>Or open: /cast/{castCode}</Text>
                <Text style={styles.castSteps}>
                  1. Phone and TV on same Wi‑Fi{'\n'}
                  2. On TV open website → Cast TV{'\n'}
                  3. Enter code → movie plays on big screen
                </Text>
                <TouchableOpacity style={styles.castShareBtn} onPress={shareCast}>
                  <Text style={styles.castShareText}>Share Cast Link</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.castEndBtn} onPress={endCast}>
                  <Text style={styles.castEndText}>Stop Casting</Text>
                </TouchableOpacity>
              </>
            ) : (
              <Text style={styles.castHint}>Could not start cast. Check backend is running.</Text>
            )}
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { backgroundColor: '#000', width: '100%' },
  rootLandscape: { height: SCREEN_W },
  playerBox: { width: '100%', height: SCREEN_W * (9 / 16), backgroundColor: '#000', position: 'relative' },
  playerBoxLandscape: { height: SCREEN_W, width: SCREEN_H },
  video: { width: '100%', height: '100%' },
  brightnessOverlay: { ...StyleSheet.absoluteFillObject, backgroundColor: '#000', zIndex: 1 },
  tapRow: { ...StyleSheet.absoluteFillObject, flexDirection: 'row', zIndex: 2 },
  tapZone: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  seekFlash: { alignItems: 'center', backgroundColor: 'rgba(0,0,0,0.45)', padding: 14, borderRadius: 40 },
  seekFlashText: { color: '#fff', fontWeight: '800', marginTop: 4 },
  gestureHint: {
    position: 'absolute',
    alignSelf: 'center',
    top: '42%',
    backgroundColor: 'rgba(0,0,0,0.7)',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    zIndex: 5
  },
  gestureHintText: { color: '#fff', fontWeight: '700' },
  lockCenter: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 6,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.25)'
  },
  lockText: { color: '#fff', marginTop: 8, fontWeight: '700' },
  controls: { ...StyleSheet.absoluteFillObject, zIndex: 4, justifyContent: 'space-between', backgroundColor: 'rgba(0,0,0,0.35)' },
  topBar: { flexDirection: 'row', alignItems: 'center', paddingTop: 10, paddingHorizontal: 12, gap: 10 },
  title: { flex: 1, color: '#fff', fontWeight: '800', fontSize: 15 },
  iconBtn: { padding: 8, backgroundColor: 'rgba(255,255,255,0.12)', borderRadius: 20 },
  iconBtnLg: { padding: 12 },
  centerRow: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 28 },
  playBtn: { width: 64, height: 64, borderRadius: 32, backgroundColor: '#00ed82', alignItems: 'center', justifyContent: 'center' },
  bottomBar: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, gap: 8 },
  time: { color: '#ddd', fontSize: 11, fontVariant: ['tabular-nums'], width: 42, textAlign: 'center' },
  seekTrack: { flex: 1, height: 18, justifyContent: 'center' },
  seekFill: { height: 4, backgroundColor: '#00ed82', borderRadius: 2 },
  seekKnob: {
    position: 'absolute',
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#fff',
    marginLeft: -6,
    top: 3
  },
  toolRow: { flexDirection: 'row', justifyContent: 'space-around', paddingBottom: 10, paddingTop: 6 },
  toolBtn: { alignItems: 'center', gap: 2 },
  toolLabel: { color: '#eee', fontSize: 10, fontWeight: '700' },
  loading: { ...StyleSheet.absoluteFillObject, justifyContent: 'center', alignItems: 'center', zIndex: 3 },
  ytOverlay: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 7,
    backgroundColor: 'rgba(0,0,0,0.72)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20
  },
  ytTitle: { color: '#fff', fontSize: 18, fontWeight: '900' },
  ytSub: { color: '#94a3b8', marginTop: 6, marginBottom: 16, textAlign: 'center' },
  ytBtn: {
    flexDirection: 'row',
    gap: 8,
    backgroundColor: '#00ed82',
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderRadius: 24,
    alignItems: 'center'
  },
  ytBtnText: { color: '#000', fontWeight: '900' },
  modalBackdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.65)', justifyContent: 'flex-end' },
  sheet: { backgroundColor: '#161822', borderTopLeftRadius: 18, borderTopRightRadius: 18, padding: 18 },
  sheetTitle: { color: '#fff', fontSize: 16, fontWeight: '900', marginBottom: 12 },
  sheetRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 12, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: '#333' },
  sheetRowText: { color: '#eee', fontSize: 15, fontWeight: '600' },
  castSheet: { backgroundColor: '#161822', borderTopLeftRadius: 18, borderTopRightRadius: 18, padding: 20, minHeight: 320 },
  castHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  castHint: { color: '#94a3b8', fontSize: 13, lineHeight: 18, marginBottom: 12 },
  castCode: { color: '#00ed82', fontSize: 42, fontWeight: '900', letterSpacing: 8, textAlign: 'center', marginVertical: 12 },
  castUrl: { color: '#64748b', textAlign: 'center', fontSize: 12, marginBottom: 10 },
  castSteps: { color: '#cbd5e1', fontSize: 12, lineHeight: 20, marginBottom: 16 },
  castShareBtn: { backgroundColor: '#00ed82', borderRadius: 24, paddingVertical: 12, alignItems: 'center', marginBottom: 10 },
  castShareText: { color: '#000', fontWeight: '900' },
  castEndBtn: { borderWidth: 1, borderColor: '#ef4444', borderRadius: 24, paddingVertical: 12, alignItems: 'center' },
  castEndText: { color: '#ef4444', fontWeight: '800' }
});
