import React, { useEffect, useRef, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Hls from 'hls.js';
import { Cast, Play, Tv } from 'lucide-react';
import { api } from '../services/api';

export default function CastTVPage() {
  const { code: routeCode } = useParams();
  const navigate = useNavigate();
  const videoRef = useRef(null);
  const hlsRef = useRef(null);

  const [inputCode, setInputCode] = useState(routeCode || '');
  const [session, setSession] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(!!routeCode);

  const attachStream = (url, startAt = 0) => {
    const video = videoRef.current;
    if (!video || !url) return;

    if (hlsRef.current) {
      hlsRef.current.destroy();
      hlsRef.current = null;
    }

    if (url.includes('youtube.com') || url.includes('youtu.be')) {
      setError('YouTube cast: open the YouTube app on your TV with the same video.');
      return;
    }

    if (Hls.isSupported() && url.includes('.m3u8')) {
      const hls = new Hls();
      hls.loadSource(url);
      hls.attachMedia(video);
      hls.on(Hls.Events.MANIFEST_PARSED, () => {
        if (startAt > 0) video.currentTime = startAt;
        video.play().catch(() => {});
      });
      hlsRef.current = hls;
    } else {
      video.src = url;
      video.onloadedmetadata = () => {
        if (startAt > 0) video.currentTime = startAt;
        video.play().catch(() => {});
      };
    }
  };

  const connect = async (code) => {
    const clean = String(code || '').trim().toUpperCase();
    if (clean.length < 4) {
      setError('Enter the 6-letter code from your phone');
      return;
    }
    setLoading(true);
    setError('');
    try {
      const res = await api.getCastSession(clean);
      if (!res.success) {
        setError(res.message || 'Session not found');
        setSession(null);
        return;
      }
      setSession(res.data);
      navigate(`/cast/${clean}`, { replace: true });
      setTimeout(() => attachStream(res.data.stream_url, res.data.position_seconds || 0), 50);
    } catch (e) {
      setError(e.message || 'Could not connect');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (routeCode) connect(routeCode);
    return () => {
      if (hlsRef.current) hlsRef.current.destroy();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [routeCode]);

  // Poll for pause / seek updates from phone
  useEffect(() => {
    if (!session?.code) return undefined;
    const timer = setInterval(async () => {
      const res = await api.getCastSession(session.code);
      if (!res.success || !videoRef.current) return;
      const next = res.data;
      setSession(next);
      if (Math.abs((videoRef.current.currentTime || 0) - (next.position_seconds || 0)) > 4) {
        videoRef.current.currentTime = next.position_seconds || 0;
      }
      if (next.is_playing === false) videoRef.current.pause();
      else if (videoRef.current.paused) videoRef.current.play().catch(() => {});
    }, 3000);
    return () => clearInterval(timer);
  }, [session?.code]);

  if (session?.stream_url) {
    return (
      <div className="min-h-screen bg-black text-white flex flex-col">
        <div className="flex items-center justify-between px-6 py-4 bg-zinc-950 border-b border-white/10">
          <div className="flex items-center gap-3">
            <Tv className="w-5 h-5 text-[#00ed82]" />
            <div>
              <p className="text-xs text-zinc-400 uppercase tracking-wider">Casting from phone</p>
              <h1 className="text-lg font-bold">{session.title}</h1>
            </div>
          </div>
          <span className="font-mono text-[#00ed82] text-xl tracking-widest">{session.code}</span>
        </div>
        <div className="flex-1 flex items-center justify-center bg-black">
          <video ref={videoRef} className="w-full max-h-[85vh] object-contain" controls autoPlay playsInline />
        </div>
        {error && <p className="text-center text-amber-400 py-3 text-sm">{error}</p>}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0f1014] text-white flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-[#161822] border border-white/10 rounded-2xl p-8 shadow-2xl">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-full bg-[#00ed82]/15 flex items-center justify-center">
            <Cast className="w-6 h-6 text-[#00ed82]" />
          </div>
          <div>
            <h1 className="text-2xl font-black">Cast to TV</h1>
            <p className="text-sm text-zinc-400">Enter the code shown on your phone</p>
          </div>
        </div>

        <input
          value={inputCode}
          onChange={(e) => setInputCode(e.target.value.toUpperCase())}
          maxLength={6}
          placeholder="ABC123"
          className="w-full text-center text-3xl font-black tracking-[0.35em] bg-black/40 border border-zinc-700 rounded-xl py-4 mb-4 focus:outline-none focus:border-[#00ed82]"
        />

        {error && <p className="text-red-400 text-sm mb-3">{error}</p>}

        <button
          type="button"
          disabled={loading}
          onClick={() => connect(inputCode)}
          className="w-full flex items-center justify-center gap-2 bg-[#00ed82] text-black font-black py-3.5 rounded-full hover:brightness-110 disabled:opacity-60"
        >
          <Play className="w-5 h-5 fill-current" />
          {loading ? 'Connecting…' : 'Start on this TV'}
        </button>

        <ol className="mt-6 text-xs text-zinc-400 space-y-2 list-decimal list-inside">
          <li>Open a free movie in the StreamStar mobile app</li>
          <li>Tap the Cast TV icon in the MX Player</li>
          <li>Type the 6-letter code here (same Wi‑Fi)</li>
        </ol>
      </div>
    </div>
  );
}
