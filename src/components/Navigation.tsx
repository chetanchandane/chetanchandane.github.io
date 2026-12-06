import React, { useEffect } from "react";
import { Menu, X, ArrowUpRight, Sparkles, FileText } from "lucide-react";
import { AppPath } from "../hooks/useRoute";
import "../assets/styles/Navigation.scss";

interface NavigationProps {
  currentPath: AppPath;
  onNavigate: (path: AppPath, hashId?: string) => void;
  onAskChetan: () => void;
  onOpenResume: () => void;
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
}

const SECTION_LINKS = [
  { label: "Projects", id: "projects" },
  { label: "Skills", id: "skills" },
  { label: "Experience", id: "experience" },
];

function Navigation({
  currentPath,
  onNavigate,
  onAskChetan,
  onOpenResume,
  mobileMenuOpen,
  setMobileMenuOpen,
}: NavigationProps) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileMenuOpen, setMobileMenuOpen]);

  const handleSectionClick = (sectionId: string) => {
    setMobileMenuOpen(false);
    onNavigate("/", sectionId);
  };

  const handleMoreProjectsClick = () => {
    setMobileMenuOpen(false);
    onNavigate("/projects");
  };

  const handleResumeClick = () => {
    setMobileMenuOpen(false);
    onOpenResume();
  };

  return (
    <header className="site-nav">
      <div className="site-nav__inner">
        <a
          href="/"
          className="site-nav__brand"
          onClick={(e) => {
            e.preventDefault();
            setMobileMenuOpen(false);
            onNavigate("/");
          }}
        >
          Chetan<span className="site-nav__dot">.</span>
        </a>

        {/* Desktop navigation */}
        <nav className="site-nav__desktop" aria-label="Primary">
          {SECTION_LINKS.map((item) => (
            <button
              key={item.id}
              type="button"
              className="site-nav__link"
              onClick={() => handleSectionClick(item.id)}
            >
              {item.label}
            </button>
          ))}

          <a
            href="/projects"
            className={`site-nav__more${currentPath === "/projects" ? " is-active" : ""}`}
            onClick={(e) => {
              e.preventDefault();
              handleMoreProjectsClick();
            }}
          >
            More Projects
            <ArrowUpRight size={14} />
          </a>

          <button
            type="button"
            className="site-nav__link site-nav__resume"
            onClick={handleResumeClick}
          >
            <FileText size={14} />
            Resume
          </button>

          <button
            type="button"
            className="site-nav__ask"
            onClick={onAskChetan}
          >
            <Sparkles size={14} />
            Ask AI
          </button>
        </nav>

        {/* Mobile controls — strictly NO Ask My Twin CTA here to avoid duplicate mobile CTAs */}
        <div className="site-nav__mobile-actions">
          <a
            href="/projects"
            className={`site-nav__more site-nav__more--compact${
              currentPath === "/projects" ? " is-active" : ""
            }`}
            onClick={(e) => {
              e.preventDefault();
              handleMoreProjectsClick();
            }}
          >
            More Projects
          </a>
          <button
            type="button"
            className="site-nav__burger"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile slide-down menu — intentionally excludes Ask My Twin CTA */}
      {mobileMenuOpen && (
        <div className="site-nav__drawer" role="dialog" aria-label="Mobile menu">
          <div className="site-nav__drawer-list">
            {SECTION_LINKS.map((item) => (
              <button
                key={item.id}
                type="button"
                className="site-nav__drawer-item"
                onClick={() => handleSectionClick(item.id)}
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              className="site-nav__drawer-item"
              onClick={handleMoreProjectsClick}
            >
              More Projects
              <ArrowUpRight size={15} />
            </button>
            <button
              type="button"
              className="site-nav__drawer-item"
              onClick={handleResumeClick}
            >
              Resume
              <FileText size={15} />
            </button>
          </div>
        </div>
      )}
    </header>
  );
}

export default Navigation;
