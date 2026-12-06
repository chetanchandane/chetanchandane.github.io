import React from "react";
import { Github, Linkedin, BookOpen, Mail } from "lucide-react";
import { PROFILE } from "../data/portfolio";
import LinkedInBadge from "./LinkedInBadge";
import "../assets/styles/Footer.scss";

function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div className="site-footer__brand">
          <strong>Chetan Chandane</strong>
          <span>AI Engineer · Production Agents &amp; Evals</span>
        </div>

        <div className="site-footer__links">
          <a href={PROFILE.github} target="_blank" rel="noreferrer" aria-label="GitHub">
            <Github size={17} />
          </a>
          <LinkedInBadge>
            <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <Linkedin size={17} />
            </a>
          </LinkedInBadge>
          <a href={PROFILE.medium} target="_blank" rel="noreferrer" aria-label="Medium">
            <BookOpen size={17} />
          </a>
          <a href={`mailto:${PROFILE.email}`} aria-label="Email">
            <Mail size={17} />
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
