import React from "react";
import { EXPERIENCE } from "../data/portfolio";
import "../assets/styles/Timeline.scss";

function Timeline() {
  return (
    <section className="page-section experience" id="experience">
      <div className="section-inner">
        <div className="section-head">
          <span className="eyebrow">Experience</span>
          <h2>Production Engineering Impact</h2>
          <p className="section-sub">
            Shipping reliable enterprise systems, ML pipelines, and event-driven automation
            with measurable operational impact.
          </p>
        </div>

        <div className="exp-list">
          {EXPERIENCE.map((item) => (
            <article key={item.id} className="exp-row">
              <div className="exp-row__meta">
                <span className="exp-row__dates">{item.dates}</span>
                <span className="exp-row__company">{item.company}</span>
                <span className="exp-row__location">{item.location}</span>
              </div>

              <div className="exp-row__content">
                <h3>{item.role}</h3>
                <ul>
                  {item.highlights.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
                <div className="exp-row__stack">
                  {item.stack.map((tech) => (
                    <span key={tech} className="tech-tag">
                      {tech}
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

export default Timeline;
