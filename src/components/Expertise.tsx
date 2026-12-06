import React from "react";
import { SKILL_PILLARS } from "../data/portfolio";
import "../assets/styles/Expertise.scss";

function Expertise() {
  return (
    <section className="page-section expertise" id="skills">
      <div className="section-inner">
        <div className="section-head">
          <span className="eyebrow">Core Stack</span>
          <h2>Defensible Skills</h2>
          <p className="section-sub">
            Only the production stack backed directly by the four systems above and
            enterprise engineering work — zero filler buzzwords.
          </p>
        </div>

        <div className="skills-matrix">
          {SKILL_PILLARS.map((pillar) => (
            <div key={pillar.index} className="skill-cell">
              <div className="skill-cell__head">
                <span className="skill-cell__index">{pillar.index}</span>
                <h3>{pillar.title}</h3>
              </div>
              <p>{pillar.summary}</p>
              <div className="skill-cell__tags">
                {pillar.items.map((item) => (
                  <span key={item} className="skill-tag">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Expertise;
