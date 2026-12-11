import React from "react";
import { Mail, Linkedin, ArrowUpRight, CalendarClock } from "lucide-react";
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
          <h2>Hiring an AI engineer? Let&apos;s talk.</h2>
          <p className="section-sub">
            I&apos;m looking for an AI Engineer or Software Engineer role where I can ship
            production agents, RAG, and eval infrastructure. Reach out directly below. I read
            everything and reply fast.
          </p>
        </div>

        {PROFILE.availability && (
          <p className="contact-availability">
            <span className="contact-availability-dot" aria-hidden="true" />
            {PROFILE.availability}
          </p>
        )}

        <div className="contact-actions">
          <a
            className="btn btn--primary"
            href={`mailto:${PROFILE.email}?subject=Let%27s%20talk`}
          >
            <Mail size={16} />
            Email me
          </a>
          {PROFILE.bookingUrl && (
            <a
              className="btn btn--glass"
              href={PROFILE.bookingUrl}
              target="_blank"
              rel="noreferrer"
            >
              <CalendarClock size={16} />
              Book a 15-min call
            </a>
          )}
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
