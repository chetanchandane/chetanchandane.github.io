import React, { useState } from "react";
import { ArrowLeft, ExternalLink, Github, Globe } from "lucide-react";
import { ARCHIVE_PROJECTS, ArchiveCategory } from "../data/projects";
import { AppPath } from "../hooks/useRoute";
import "../assets/styles/MoreProjects.scss";

interface MoreProjectsProps {
  onNavigate: (path: AppPath) => void;
}

const CATEGORIES: ArchiveCategory[] = [
  "All",
  "RAG & Distributed AI",
  "Cloud & DevOps",
  "Commercial",
  "ML",
];

function MoreProjects({ onNavigate }: MoreProjectsProps) {
  const [category, setCategory] = useState<ArchiveCategory>("All");

  const filtered =
    category === "All"
      ? ARCHIVE_PROJECTS
      : ARCHIVE_PROJECTS.filter((p) => p.category === category);

  return (
    <section className="more-projects">
      <div className="section-inner">
        <button
          type="button"
          className="more-projects__back"
          onClick={() => onNavigate("/")}
        >
          <ArrowLeft size={15} />
          <span>Back to Portfolio</span>
        </button>

        <div className="section-head">
          <span className="eyebrow">Project Archive</span>
          <h1>More Projects</h1>
          <p className="section-sub">
            Additional distributed systems, earlier RAG pipelines, commercial builds,
            cloud automation, and ML experiments.
          </p>
        </div>

        <div className="more-projects__filters" role="group" aria-label="Filter projects">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`filter-pill${category === cat ? " is-active" : ""}`}
              aria-pressed={category === cat}
              onClick={() => setCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="more-projects__grid">
          {filtered.map((project) => {
            const primaryUrl = project.liveUrl || project.repoUrl;
            return (
              <article key={project.id} className="archive-card">
                <div className="archive-card__top">
                  <span className="archive-card__category">{project.category}</span>
                  <div className="archive-card__links">
                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="archive-card__pill"
                        aria-label={`${project.name} GitHub`}
                      >
                        <Github size={13} />
                        <span>GitHub</span>
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="archive-card__pill archive-card__pill--live"
                        aria-label={`${project.name} Live site`}
                      >
                        <Globe size={13} />
                        <span>Live</span>
                        <ExternalLink size={11} />
                      </a>
                    )}
                  </div>
                </div>

                <h2>
                  {primaryUrl ? (
                    <a href={primaryUrl} target="_blank" rel="noreferrer">
                      {project.name}
                    </a>
                  ) : (
                    project.name
                  )}
                </h2>

                <p className="archive-card__desc">{project.description}</p>

                <div className="archive-card__tech">
                  {project.tech.map((t) => (
                    <span key={t} className="tech-tag">
                      {t}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default MoreProjects;
