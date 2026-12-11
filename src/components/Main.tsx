import React, { useState } from "react";
import {
  FileText,
  Sparkles,
  Play,
  Maximize2,
  Github,
  Linkedin,
  Mail,
  BookOpen,
} from "lucide-react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faXTwitter } from "@fortawesome/free-brands-svg-icons";
import profilePic from "../assets/images/my-profile-pic.jpeg";
import { PROFILE } from "../data/portfolio";
import { INTRO_VIDEO, VideoWalkthrough } from "../data/projects";
import "../assets/styles/Main.scss";

interface MainProps {
  onAskChetan: () => void;
  onOpenResume: () => void;
  onSelectVideo: (video: VideoWalkthrough, projectTitle: string, mode?: "pip" | "theater") => void;
  askButtonRef?: React.RefObject<HTMLButtonElement>;
}

function isRealLoomUrl(url: string): boolean {
  return url.includes("loom.com/") && !url.includes("placeholder");
}

function toLoomEmbedUrl(url: string): string {
  const match = url.match(/loom\.com\/(?:share|embed)\/([a-zA-Z0-9]+)/);
  if (!match) return url;
  return `https://www.loom.com/embed/${match[1]}?autoplay=1&hide_owner=true&hide_share=true&hide_title=true`;
}

function Main({ onAskChetan, onOpenResume, onSelectVideo, askButtonRef }: MainProps) {
  const [inlinePlayed, setInlinePlayed] = useState(false);

  const handleFacadePlay = () => {
    if (isRealLoomUrl(INTRO_VIDEO.url) && !INTRO_VIDEO.isPlaceholder) {
      setInlinePlayed(true);
    } else {
      onSelectVideo(INTRO_VIDEO, "Chetan Chandane — Intro", "theater");
    }
  };

  return (
    <section className="hero" id="top">
      <div className="hero__inner">
        <div className="hero__copy">
          <div className="hero__badge">
            <span className="hero__status-dot" aria-hidden="true" />
            <span>{PROFILE.eyebrow}</span>
          </div>

          <h1 className="hero__name">{PROFILE.name}</h1>

          <p className="hero__headline">{PROFILE.headline}</p>
          <p className="hero__lede">{PROFILE.lede}</p>

          {PROFILE.availability && (
            <p className="hero__availability">
              <span className="hero__availability-dot" aria-hidden="true" />
              {PROFILE.availability}
            </p>
          )}

          <div className="hero__cta">
            <button
              type="button"
              className="btn btn--primary"
              onClick={() => {
                window.location.href = `mailto:${PROFILE.email}?subject=Let%27s%20talk`;
              }}
            >
              <Mail size={16} />
              Email me
            </button>

            <button
              ref={askButtonRef}
              type="button"
              className="btn btn--glass"
              onClick={onAskChetan}
            >
              <Sparkles size={16} />
              Ask my AI twin
            </button>

            <button
              type="button"
              className="btn btn--glass"
              onClick={onOpenResume}
            >
              <FileText size={16} />
              Resume
            </button>
          </div>

          <div className="hero__socials" aria-label="Profile links">
            <a href={PROFILE.github} target="_blank" rel="noreferrer" aria-label="GitHub">
              <Github size={18} />
              <span>GitHub</span>
            </a>
            <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <Linkedin size={18} />
              <span>LinkedIn</span>
            </a>
            <a href={PROFILE.x} target="_blank" rel="noreferrer" aria-label="X (@ChetanCh1080)">
              <FontAwesomeIcon icon={faXTwitter} />
              <span>@ChetanCh1080</span>
            </a>
            <a href={PROFILE.medium} target="_blank" rel="noreferrer" aria-label="Medium">
              <BookOpen size={18} />
              <span>Medium</span>
            </a>
            <a href={`mailto:${PROFILE.email}`} aria-label="Email">
              <Mail size={18} />
              <span>Email</span>
            </a>
          </div>
        </div>

        {/* Lightweight Loom Intro Video Facade — zero iframe loaded until clicked */}
        <div className="hero__video-wrap">
          <div className="hero-video-card">
            <div className="hero-video-card__frame">
              {inlinePlayed && isRealLoomUrl(INTRO_VIDEO.url) ? (
                <iframe
                  src={toLoomEmbedUrl(INTRO_VIDEO.url)}
                  title={INTRO_VIDEO.title}
                  allow="autoplay; fullscreen; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <button
                  type="button"
                  className="hero-video-facade"
                  onClick={handleFacadePlay}
                  aria-label={`Play ${INTRO_VIDEO.title}`}
                >
                  {INTRO_VIDEO.thumbnailUrl && (
                    <>
                      <img
                        src={INTRO_VIDEO.thumbnailUrl}
                        alt={INTRO_VIDEO.title}
                        className="hero-video-facade__thumb"
                      />
                      <span className="hero-video-facade__scrim" aria-hidden="true" />
                    </>
                  )}
                  <div className="hero-video-facade__bg">
                    <img
                      src={profilePic}
                      alt="Chetan Chandane intro video thumbnail"
                      className="hero-video-facade__avatar"
                    />
                    <div className="hero-video-facade__meta">
                      <span className="hero-video-facade__tag">LOOM INTRO</span>
                      <span className="hero-video-facade__title">{INTRO_VIDEO.title}</span>
                    </div>
                  </div>
                  <span className="hero-video-facade__play" aria-hidden="true">
                    <Play size={22} fill="currentColor" />
                  </span>
                  <span className="hero-video-facade__duration">{INTRO_VIDEO.duration}</span>
                </button>
              )}
            </div>

            <div className="hero-video-card__footer">
              <p>{INTRO_VIDEO.metricDescription}</p>
              <button
                type="button"
                className="hero-video-card__popout"
                onClick={() => onSelectVideo(INTRO_VIDEO, "Chetan Chandane — Intro", "pip")}
                aria-label="Open intro video in floating player with speed controls"
              >
                <Maximize2 size={13} />
                <span>PiP / Speed</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Main;
