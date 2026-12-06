import React, { useState } from "react";
import { ArrowLeft, ExternalLink } from "lucide-react";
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
            Additional distributed systems, earlier RAG prototypes, client web builds,
            cloud infrastructure automation, and ML experiments.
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
          {filtered.map((project) => (
            <article key={project.id} className="archive-card">
              <a
                href={project.url}
                target="_blank"
                rel="noreferrer"
                className="archive-card__thumb"
              >
                <img src={project.thumbnail} alt={project.name} loading="lazy" />
              </a>

              <div className="archive-card__body">
                <div className="archive-card__meta">
                  <span className="archive-card__category">{project.category}</span>
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noreferrer"
                    className="archive-card__link"
                    aria-label={`Open ${project.name}`}
                  >
                    <ExternalLink size={15} />
                  </a>
                </div>

                <h2>
                  <a href={project.url} target="_blank" rel="noreferrer">
                    {project.name}
                  </a>
                </h2>
                <p>{project.description}</p>

                <div className="archive-card__tech">
                  {project.tech.map((t) => (
                    <span key={t} className="tech-tag">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default MoreProjects;
