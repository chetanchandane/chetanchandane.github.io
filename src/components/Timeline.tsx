import React from "react";
import { Briefcase } from "lucide-react";
import { EXPERIENCE } from "../data/portfolio";
import "../assets/styles/Timeline.scss";

function Timeline() {
  return (
    <section className="page-section experience" id="experience">
      <div className="section-inner">
        <div className="section-head">
          <span className="eyebrow">Experience</span>
          <h2>Career Timeline</h2>
          <p className="section-sub">
            Shipping reliable enterprise systems, ML pipelines, and event-driven automation
            with measurable operational impact.
          </p>
        </div>

        <ol className="timeline-track">
          {EXPERIENCE.map((item, idx) => (
            <li
              key={item.id}
              className={`timeline-item${idx % 2 === 1 ? " timeline-item--alt" : ""}`}
            >
              <span className="timeline-node" aria-hidden="true">
                <Briefcase size={15} />
              </span>

              <div className="timeline-date-col">
                <span className="timeline-dates">{item.dates}</span>
                <span className="timeline-location">{item.location}</span>
              </div>

              <article className="timeline-card">
                <div className="timeline-card__mobile-meta">
                  <span className="timeline-dates">{item.dates}</span>
                  <span className="timeline-location">{item.location}</span>
                </div>

                <h3>{item.role}</h3>
                <p className="timeline-card__company">{item.company}</p>

                <ul>
                  {item.highlights.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>

                <div className="timeline-card__stack">
                  {item.stack.map((tech) => (
                    <span key={tech} className="tech-tag">
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export default Timeline;
