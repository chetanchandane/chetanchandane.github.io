import React, { useEffect, useRef, useState } from "react";
import { Maximize2, Minimize2, X, Gauge, PlayCircle } from "lucide-react";
import { VideoWalkthrough } from "../data/projects";
import "../assets/styles/VideoPlayerOverlay.scss";

export interface ActiveVideoState {
  video: VideoWalkthrough;
  projectTitle: string;
  mode: "pip" | "theater";
}

interface VideoPlayerOverlayProps {
  activeVideo: ActiveVideoState | null;
  onClose: () => void;
  onToggleMode: () => void;
}

const PLAYBACK_SPEEDS = [1, 1.25, 1.5, 2] as const;

declare global {
  interface Window {
    YT?: {
      Player: new (
        el: HTMLElement | string,
        opts: {
          videoId: string;
          playerVars?: Record<string, string | number>;
          events?: {
            onReady?: (event: { target: YTPlayerInstance }) => void;
          };
        }
      ) => YTPlayerInstance;
    };
    onYouTubeIframeAPIReady?: () => void;
  }
}

interface YTPlayerInstance {
  setPlaybackRate: (rate: number) => void;
  destroy: () => void;
}

function getYouTubeId(url: string): string | null {
  const match = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([A-Za-z0-9_-]{6,})/);
  return match ? match[1] : null;
}

function getLoomEmbedUrl(url: string, speed: number): string {
  const match = url.match(/loom\.com\/(?:share|embed)\/([a-zA-Z0-9]+)/);
  const base = match ? `https://www.loom.com/embed/${match[1]}` : url;
  const separator = base.includes("?") ? "&" : "?";
  return `${base}${separator}autoplay=1&hide_owner=true&hide_share=true&hide_title=true&speed=${speed}`;
}

let ytApiPromise: Promise<void> | null = null;
function loadYouTubeIframeApi(): Promise<void> {
  if (typeof window === "undefined") return Promise.resolve();
  if (window.YT?.Player) return Promise.resolve();
  if (ytApiPromise) return ytApiPromise;

  ytApiPromise = new Promise((resolve) => {
    const prev = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      if (prev) prev();
      resolve();
    };
    const script = document.createElement("script");
    script.src = "https://www.youtube.com/iframe_api";
    script.async = true;
    document.head.appendChild(script);
  });

  return ytApiPromise;
}

function VideoPlayerOverlay({ activeVideo, onClose, onToggleMode }: VideoPlayerOverlayProps) {
  const [speed, setSpeed] = useState<number>(1.25);
  const ytContainerRef = useRef<HTMLDivElement>(null);
  const videoElRef = useRef<HTMLVideoElement>(null);
  const ytPlayerRef = useRef<YTPlayerInstance | null>(null);
  const speedRef = useRef<number>(speed);
  speedRef.current = speed;

  // Escape closes theater mode (or PiP)
  useEffect(() => {
    if (!activeVideo) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeVideo, onClose]);

  // Lock body scroll only in theater modal mode
  useEffect(() => {
    if (activeVideo?.mode === "theater") {
      const prev = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = prev;
      };
    }
  }, [activeVideo?.mode]);

  // Mount YouTube IFrame API player for real YouTube URLs (preserve instance across PiP <-> Theater)
  const videoId = activeVideo?.video.id;
  const videoUrl = activeVideo?.video.url;
  const videoPlatform = activeVideo?.video.platform;
  const videoIsPlaceholder = activeVideo?.video.isPlaceholder;

  useEffect(() => {
    if (!videoId || !videoUrl || videoPlatform !== "youtube" || videoIsPlaceholder) return;

    const ytId = getYouTubeId(videoUrl);
    if (!ytId || !ytContainerRef.current) return;

    let cancelled = false;
    loadYouTubeIframeApi().then(() => {
      if (cancelled || !ytContainerRef.current || !window.YT?.Player) return;
      if (ytPlayerRef.current) {
        ytPlayerRef.current.destroy();
        ytPlayerRef.current = null;
      }
      ytPlayerRef.current = new window.YT.Player(ytContainerRef.current, {
        videoId: ytId,
        playerVars: {
          autoplay: 1,
          enablejsapi: 1,
          playsinline: 1,
          rel: 0,
          modestbranding: 1,
        },
        events: {
          onReady: (e) => {
            e.target.setPlaybackRate(speedRef.current);
          },
        },
      });
    });

    return () => {
      cancelled = true;
      if (ytPlayerRef.current) {
        ytPlayerRef.current.destroy();
        ytPlayerRef.current = null;
      }
    };
  }, [videoId, videoUrl, videoPlatform, videoIsPlaceholder]);

  const handleSpeedChange = (nextSpeed: number) => {
    setSpeed(nextSpeed);
    if (ytPlayerRef.current) {
      try {
        ytPlayerRef.current.setPlaybackRate(nextSpeed);
      } catch {
        // ignore if player is not yet ready
      }
    }
    if (videoElRef.current) {
      try {
        videoElRef.current.playbackRate = nextSpeed;
      } catch {
        // ignore if the element is not ready
      }
    }
  };

  if (!activeVideo) return null;

  const { video, projectTitle, mode } = activeVideo;
  const isTheater = mode === "theater";
  const isPlaceholder = Boolean(video.isPlaceholder || video.url.includes("PLACEHOLDER") || video.url.includes("placeholder"));

  return (
    <div
      className={`video-overlay video-overlay--${mode}`}
      role="dialog"
      aria-modal={isTheater}
      aria-label={`${projectTitle}: ${video.title}`}
    >
      {isTheater && (
        <div
          className="video-overlay__backdrop"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <div className="video-overlay__shell">
        <div className="video-overlay__topbar">
          <div className="video-overlay__titles">
            <span className="video-overlay__project">{projectTitle}</span>
            <strong className="video-overlay__title">{video.title}</strong>
          </div>

          <div className="video-overlay__actions">
            <button
              type="button"
              className="video-overlay__btn"
              onClick={onToggleMode}
              aria-label={isTheater ? "Dock to mini-player" : "Enlarge to theater mode"}
              title={isTheater ? "Dock to mini-player" : "Theater mode"}
            >
              {isTheater ? <Minimize2 size={15} /> : <Maximize2 size={15} />}
              <span className="video-overlay__btn-label">
                {isTheater ? "PiP" : "Theater"}
              </span>
            </button>

            <button
              type="button"
              className="video-overlay__btn"
              onClick={onClose}
              aria-label="Close video player"
            >
              <X size={16} />
            </button>
          </div>
        </div>

        <div className="video-overlay__stage">
          {isPlaceholder ? (
            <div className="video-overlay__placeholder">
              <PlayCircle size={36} className="video-overlay__placeholder-icon" />
              <div className="video-overlay__placeholder-meta">
                <span>
                  {video.platform.toUpperCase()} · {video.duration} · {speed}x speed active
                </span>
                <h4>{video.title}</h4>
                <p>{video.metricDescription}</p>
                <code>
                  {/* TODO */}Swap URL in src/data/projects.ts ({video.id})
                </code>
              </div>
            </div>
          ) : video.platform === "youtube" ? (
            <div ref={ytContainerRef} className="video-overlay__yt-target" />
          ) : video.platform === "file" ? (
            <video
              ref={videoElRef}
              src={video.url}
              poster={video.posterUrl}
              controls
              autoPlay
              playsInline
              preload="metadata"
            />
          ) : (
            <iframe
              src={getLoomEmbedUrl(video.url, speed)}
              title={video.title}
              allow="autoplay; fullscreen; picture-in-picture"
              allowFullScreen
            />
          )}
        </div>

        <div className="video-overlay__controls">
          <div className="video-overlay__metric">
            <span>{video.metricDescription}</span>
          </div>

          <div className="video-overlay__speed" role="group" aria-label="Playback speed">
            <span className="video-overlay__speed-label">
              <Gauge size={13} />
              Speed
            </span>
            {PLAYBACK_SPEEDS.map((rate) => (
              <button
                key={rate}
                type="button"
                className={`speed-pill${speed === rate ? " is-active" : ""}`}
                aria-pressed={speed === rate}
                onClick={() => handleSpeedChange(rate)}
              >
                {rate}x
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default VideoPlayerOverlay;
