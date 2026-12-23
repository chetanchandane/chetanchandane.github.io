import React from "react";
import "../assets/styles/ProofStrip.scss";

const METRICS = [
  { value: "0 / 1,140", label: "Cross-tenant RAG leaks in CI" },
  { value: "80% → 94%", label: "Agent dev-set pass rate via eval gate" },
  { value: "100%", label: "Clinical triage safety recall" },
  { value: "3+ yrs", label: "Enterprise & HIPAA engineering" },
];

const LOGOS = ["Excellus BCBS", "RIT (MS CS)", "Vodafone", "AWS Certified"];

function ProofStrip() {
  return (
    <section className="proof-strip" aria-label="Selected results and background">
      <div className="proof-strip__inner">
        <div className="proof-strip__metrics">
          {METRICS.map((m) => (
            <div key={m.label} className="proof-metric">
              <strong className="proof-metric__value">{m.value}</strong>
              <span className="proof-metric__label">{m.label}</span>
            </div>
          ))}
        </div>
        <div className="proof-strip__logos" aria-label="Background">
          {LOGOS.map((l) => (
            <span key={l} className="proof-logo">
              {l}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ProofStrip;
