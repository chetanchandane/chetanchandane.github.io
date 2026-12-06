import React from "react";
import { Mail, Linkedin, ArrowUpRight } from "lucide-react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faXTwitter } from "@fortawesome/free-brands-svg-icons";
import { PROFILE } from "../data/portfolio";
import LinkedInBadge from "./LinkedInBadge";
import "../assets/styles/Contact.scss";

const CHANNELS = [
  {
    key: "email",
    label: "Email",
    value: PROFILE.email,
    href: `mailto:${PROFILE.email}`,
    icon: <Mail size={18} />,
    external: false,
  },
  {
    key: "linkedin",
    label: "LinkedIn",
    value: "in/chetanchandane",
    href: PROFILE.linkedin,
    icon: <Linkedin size={18} />,
    external: true,
  },
  {
    key: "x",
    label: "X / Twitter",
    value: "@ChetanCh1080",
    href: PROFILE.x,
    icon: <FontAwesomeIcon icon={faXTwitter} />,
    external: true,
  },
];

function Contact() {
  return (
    <section className="page-section contact" id="contact">
      <div className="section-inner">
        <div className="section-head">
          <span className="eyebrow">Get in touch</span>
          <h2>Let&apos;s build something reliable</h2>
          <p className="section-sub">
            Hiring for AI Engineer (Production Agents &amp; Evals)? Reach out directly below —
            I read everything and reply fast.
          </p>
        </div>

        <div className="contact-cards">
          {CHANNELS.map((c) => {
            const card = (
              <a
                className="contact-card"
                href={c.href}
                {...(c.external ? { target: "_blank", rel: "noreferrer" } : {})}
              >
                <span className="cc-icon">{c.icon}</span>
                <span className="cc-text">
                  <span className="cc-label">{c.label}</span>
                  <span className="cc-value">{c.value}</span>
                </span>
                <ArrowUpRight size={16} className="cc-arrow" />
              </a>
            );
            return c.key === "linkedin" ? (
              <LinkedInBadge key={c.key} block>
                {card}
              </LinkedInBadge>
            ) : (
              <React.Fragment key={c.key}>{card}</React.Fragment>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Contact;
