import React, { useState } from "react";
import { ChevronDown, ExternalLink, Play, ArrowRight } from "lucide-react";
import { FLAGSHIP_PROJECTS, VideoWalkthrough } from "../data/projects";
import { AppPath } from "../hooks/useRoute";
import "../assets/styles/FeaturedProjects.scss";

interface FeaturedProjectsProps {
  onSelectVideo: (video: VideoWalkthrough, projectTitle: string, mode?: "pip" | "theater") => void;
  onNavigate: (path: AppPath) => void;
}

function getYouTubeId(url: string): string | null {
  const match = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([A-Za-z0-9_-]{6,})/);
  return match ? match[1] : null;
}

function getThumbnailSrc(video: VideoWalkthrough, fallbackThumb?: string): string | undefined {
  if (video.thumbnailUrl) return video.thumbnailUrl;
  if (video.posterUrl) return video.posterUrl;
  if (video.platform === "youtube" && !video.isPlaceholder) {
    const id = getYouTubeId(video.url);
    if (id) return `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
  }
  return fallbackThumb;
}

function FeaturedProjects({ onSelectVideo, onNavigate }: FeaturedProjectsProps) {
  const [expandedId, setExpandedId] = useState<string | null>(FLAGSHIP_PROJECTS[0].id);

  const toggleProject = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section className="page-section featured-projects" id="projects">
      <div className="section-inner">
        <div className="section-head">
          <span className="eyebrow">Flagship Systems</span>
          <h2>Production AI &amp; Eval Systems</h2>
          <p className="section-sub">
            Verified numbers first — tap <strong>Watch Walkthroughs</strong> on any system
            to inspect the architecture and live eval runs.
          </p>
        </div>

        <div className="flagship-list">
          {FLAGSHIP_PROJECTS.map((project) => {
            const hasVideos = project.videos.length > 0;
            const videoCount = project.videos.length;
            const isExpanded = hasVideos && expandedId === project.id;
            const panelId = `video-drawer-${project.id}`;
            const walkthroughLabel = isExpanded
              ? videoCount === 1
                ? "Hide Walkthrough"
                : `Hide Walkthroughs (${videoCount})`
              : videoCount === 1
                ? "Watch Walkthrough"
                : `Watch Walkthroughs (${videoCount})`;

            return (
              <article
                key={project.id}
                className={`flagship-card${isExpanded ? " is-expanded" : ""}`}
              >
                <div className="flagship-card__header">
                  <div className="flagship-card__top-row">
                    <div className="flagship-card__title-group">
                      <span className="flagship-card__index">{project.index}</span>
                      <div>
                        <h3 className="flagship-card__title">{project.name}</h3>
                        <p className="flagship-card__tagline">{project.tagline}</p>
                      </div>
                    </div>

                    <div className="flagship-card__controls">
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="flagship-card__repo"
                        aria-label={`${project.name} GitHub repository`}
                      >
                        <span>GitHub</span>
                        <ExternalLink size={13} />
                      </a>

                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="flagship-card__repo"
                          aria-label={`${project.name} live scorecard`}
                        >
                          <span>Live Scorecard</span>
                          <ExternalLink size={13} />
                        </a>
                      )}

                      {hasVideos && (
                        <button
                          type="button"
                          className={`flagship-card__walkthrough-cta${isExpanded ? " is-open" : ""}`}
                          aria-expanded={isExpanded}
                          aria-controls={panelId}
                          onClick={() => toggleProject(project.id)}
                        >
                          <Play size={13} fill="currentColor" />
                          <span>{walkthroughLabel}</span>
                          <ChevronDown
                            size={15}
                            className={`flagship-card__chevron${isExpanded ? " rotated" : ""}`}
                          />
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Result-driven numeric KPI strip directly visible to founders */}
                  <div className="flagship-card__kpis">
                    {project.kpis.map((kpi) => (
                      <div key={kpi.label} className="kpi-block">
                        <strong className="kpi-block__value">{kpi.value}</strong>
                        <span className="kpi-block__label">{kpi.label}</span>
                      </div>
                    ))}
                  </div>

                  <p className="flagship-card__desc">{project.description}</p>

                  <div className="flagship-card__tech">
                    {project.tech.map((t) => (
                      <span key={t} className="tech-tag">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Expandable Multi-Video Walkthrough Drawer */}
                {hasVideos && (
                  <div
                    id={panelId}
                    className={`video-drawer${isExpanded ? " is-open" : ""}`}
                    aria-hidden={!isExpanded}
                  >
                    <div className="video-drawer__inner">
                      <div className="video-drawer__label">
                        <span>
                          {videoCount === 1
                            ? "Walkthrough Video — tap to watch in floating PiP"
                            : "Walkthrough Videos — tap any video to watch in floating PiP"}
                        </span>
                      </div>
                      <div
                        className={`video-drawer__grid${
                          videoCount === 1 ? " video-drawer__grid--single" : ""
                        }`}
                      >
                        {project.videos.map((video) => {
                          const thumb = getThumbnailSrc(video, project.thumbnail);
                          return (
                            <button
                              key={video.id}
                              type="button"
                              className="video-card"
                              onClick={() => onSelectVideo(video, project.name, "pip")}
                            >
                              <div className="video-card__thumb">
                                {thumb ? (
                                  <img src={thumb} alt={video.title} loading="lazy" />
                                ) : (
                                  <div className="video-card__placeholder-bg">
                                    <span>{project.index}</span>
                                  </div>
                                )}
                                <span className="video-card__platform">
                                  {video.platform === "loom"
                                    ? "Loom"
                                    : video.platform === "file"
                                      ? "Demo"
                                      : "YouTube"}
                                </span>
                                <span className="video-card__duration">{video.duration}</span>
                                <span className="video-card__play" aria-hidden="true">
                                  <Play size={16} fill="currentColor" />
                                </span>
                              </div>

                              <div className="video-card__body">
                                <h4>{video.title}</h4>
                                <p>{video.metricDescription}</p>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>

        <div className="featured-projects__footer">
          <a
            href="/projects"
            className="btn btn--glass"
            onClick={(e) => {
              e.preventDefault();
              onNavigate("/projects");
            }}
          >
            Explore all 9 other projects
            <ArrowRight size={15} />
          </a>
        </div>
      </div>
    </section>
  );
}

export default FeaturedProjects;
