import React, { useEffect, useRef, useState } from 'react';
import Hls from 'hls.js';
import { Play, Pause, RotateCcw, RotateCw, Volume2, VolumeX, Maximize, Settings, Check } from 'lucide-react';

export default function VideoPlayer({ streamUrl, title, onProgress }) {
  const videoRef = useRef(null);
  const containerRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [isMuted, setIsMuted] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const [qualities, setQualities] = useState([]);
  const [currentQuality, setCurrentQuality] = useState(-1); // -1 = Auto
  const [showSettings, setShowSettings] = useState(false);
  const controlsTimeoutRef = useRef(null);

  // Initialize HLS.js or native HLS player (skipped when YouTube embed is used below)
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !streamUrl) return;
    if (/(?:youtu\.be\/|youtube\.com\/)/.test(streamUrl)) return;

    let hls = null;

    if (Hls.isSupported() && streamUrl.includes('.m3u8')) {
      hls = new Hls({
        capLevelToPlayerSize: true,
        autoStartLoad: true
      });

      hls.loadSource(streamUrl);
      hls.attachMedia(video);

      hls.on(Hls.Events.MANIFEST_PARSED, (event, data) => {
        const levels = data.levels.map((level, index) => ({
          id: index,
          height: level.height,
          bitrate: Math.round(level.bitrate / 1000)
        }));
        setQualities(levels);
      });

      hls.on(Hls.Events.LEVEL_SWITCHED, (event, data) => {
        setCurrentQuality(data.level);
      });
    } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
      // Native Safari/iOS HLS
      video.src = streamUrl;
    } else {
      video.src = streamUrl;
    }

    return () => {
      if (hls) {
        hls.destroy();
      }
    };
  }, [streamUrl]);

  // Handle Play/Pause
  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      video.play().catch(console.warn);
      setIsPlaying(true);
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  // Skip time forward/backward
  const skip = (seconds) => {
    if (videoRef.current) {
      videoRef.current.currentTime = Math.max(0, Math.min(videoRef.current.duration || 0, videoRef.current.currentTime + seconds));
    }
  };

  // Fullscreen toggle
  const toggleFullscreen = () => {
    if (!containerRef.current) return;
    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen().catch(console.warn);
    } else {
      document.exitFullscreen().catch(console.warn);
    }
  };

  // Volume toggle
  const toggleMute = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  // Time update callback
  const handleTimeUpdate = () => {
    if (!videoRef.current) return;
    const curr = videoRef.current.currentTime;
    const dur = videoRef.current.duration || 0;
    setCurrentTime(curr);
    setDuration(dur);
    if (onProgress) {
      onProgress(curr, dur);
    }
  };

  // Auto-hide controls after 3 seconds of inactivity
  const handleMouseMove = () => {
    setShowControls(true);
    if (controlsTimeoutRef.current) clearTimeout(controlsTimeoutRef.current);
    controlsTimeoutRef.current = setTimeout(() => {
      if (isPlaying) setShowControls(false);
    }, 3500);
  };

  const formatTime = (seconds) => {
    if (isNaN(seconds) || seconds === 0) return '00:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Helper to extract YouTube video ID if URL is from YouTube
  const getYouTubeVideoId = (url) => {
    if (!url) return null;
    const match = url.match(/(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=))([\w-]{11})/);
    return match ? match[1] : null;
  };

  const ytId = getYouTubeVideoId(streamUrl);

  if (ytId) {
    return (
      <div className="relative w-full aspect-video bg-black rounded-2xl overflow-hidden shadow-2xl border border-white/10">
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${ytId}?autoplay=0&rel=0&modestbranding=1`}
          title={title || 'Official Authorized Video'}
          className="w-full h-full border-0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative w-full aspect-video bg-black rounded-2xl overflow-hidden shadow-2xl group select-none"
    >
      <video
        ref={videoRef}
        onTimeUpdate={handleTimeUpdate}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onClick={togglePlay}
        className="w-full h-full object-contain cursor-pointer"
        playsInline
      />

      {/* Floating Center Play Button when paused */}
      {!isPlaying && (
        <button
          onClick={togglePlay}
          className="absolute inset-0 m-auto w-20 h-20 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-md flex items-center justify-center text-white transition transform hover:scale-110"
        >
          <Play className="w-10 h-10 fill-current ml-1" />
        </button>
      )}

      {/* Player Header Title */}
      <div
        className={`absolute top-0 left-0 right-0 p-4 bg-gradient-to-b from-black/80 to-transparent transition-opacity duration-300 flex items-center justify-between z-30 ${
          showControls ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="flex items-center space-x-3">
          <span className="bg-[#00ed82] text-black text-[10px] font-black px-2 py-0.5 rounded shadow uppercase">
            HLS Free Stream
          </span>
          <h2 className="text-sm sm:text-base font-bold text-white drop-shadow truncate">{title}</h2>
        </div>
      </div>

      {/* Player Bottom Controls Overlay */}
      <div
        className={`absolute bottom-0 left-0 right-0 px-4 py-3 bg-gradient-to-t from-black/90 via-black/50 to-transparent transition-opacity duration-300 z-30 ${
          showControls ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
      >
        {/* Progress Timeline Slider */}
        <div className="relative mb-3 flex items-center group/slider">
          <input
            type="range"
            min={0}
            max={duration || 100}
            value={currentTime}
            onChange={(e) => {
              if (videoRef.current) {
                videoRef.current.currentTime = parseFloat(e.target.value);
              }
            }}
            className="w-full h-1.5 bg-zinc-700 rounded-lg appearance-none cursor-pointer accent-[#00ed82] hover:h-2.5 transition-all"
          />
        </div>

        {/* Buttons Row */}
        <div className="flex items-center justify-between text-white text-xs">
          <div className="flex items-center space-x-4">
            <button onClick={togglePlay} className="hover:text-[#00ed82] transition">
              {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 fill-current" />}
            </button>

            <button onClick={() => skip(-10)} className="hover:text-white text-zinc-300 transition" title="Rewind 10s">
              <RotateCcw className="w-4 h-4" />
            </button>
            <button onClick={() => skip(10)} className="hover:text-white text-zinc-300 transition" title="Forward 10s">
              <RotateCw className="w-4 h-4" />
            </button>

            <div className="flex items-center space-x-2">
              <button onClick={toggleMute} className="hover:text-[#00ed82] transition">
                {isMuted ? <VolumeX className="w-5 h-5 text-red-400" /> : <Volume2 className="w-5 h-5" />}
              </button>
              <input
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={isMuted ? 0 : volume}
                onChange={(e) => {
                  const val = parseFloat(e.target.value);
                  setVolume(val);
                  if (videoRef.current) {
                    videoRef.current.volume = val;
                    videoRef.current.muted = false;
                    setIsMuted(false);
                  }
                }}
                className="w-16 h-1 bg-zinc-600 rounded appearance-none cursor-pointer accent-[#1f80e0] hidden sm:block"
              />
            </div>

            <span className="text-zinc-400 font-mono text-[11px]">
              {formatTime(currentTime)} / {formatTime(duration)}
            </span>
          </div>

          <div className="flex items-center space-x-4 relative">
            {/* Quality Selector */}
            {qualities.length > 0 && (
              <button
                onClick={() => setShowSettings(!showSettings)}
                className="hover:text-[#00ed82] flex items-center space-x-1 text-zinc-300 transition"
              >
                <Settings className="w-4 h-4" />
                <span className="text-[10px] uppercase font-bold">
                  {currentQuality === -1 ? 'Auto' : `${qualities[currentQuality]?.height || ''}p`}
                </span>
              </button>
            )}

            {/* Quality Modal Menu */}
            {showSettings && (
              <div className="absolute right-8 bottom-8 w-36 bg-zinc-900 border border-zinc-700 rounded-xl shadow-2xl py-2 z-50">
                <p className="px-3 py-1 text-[10px] font-bold text-zinc-400 uppercase tracking-wider">Video Quality</p>
                <button
                  onClick={() => {
                    setCurrentQuality(-1);
                    setShowSettings(false);
                  }}
                  className="w-full text-left px-3 py-1.5 text-xs flex items-center justify-between hover:bg-zinc-800"
                >
                  <span>Auto (Adaptive)</span>
                  {currentQuality === -1 && <Check className="w-3.5 h-3.5 text-[#00ed82]" />}
                </button>
                {qualities.map((q) => (
                  <button
                    key={q.id}
                    onClick={() => {
                      setCurrentQuality(q.id);
                      setShowSettings(false);
                    }}
                    className="w-full text-left px-3 py-1.5 text-xs flex items-center justify-between hover:bg-zinc-800"
                  >
                    <span>{q.height}p ({q.bitrate} kbps)</span>
                    {currentQuality === q.id && <Check className="w-3.5 h-3.5 text-[#00ed82]" />}
                  </button>
                ))}
              </div>
            )}

            <button onClick={toggleFullscreen} className="hover:text-[#00ed82] transition" title="Fullscreen">
              <Maximize className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
