import React, { useEffect, useRef, useState } from "react";
import {
  Navigation,
  Main,
  ProofStrip,
  FeaturedProjects,
  MoreProjects,
  VideoPlayerOverlay,
  ResumeModal,
  Expertise,
  Timeline,
  Contact,
  Footer,
  ChatWidget,
} from "./components";
import { ActiveVideoState } from "./components/VideoPlayerOverlay";
import { VideoWalkthrough } from "./data/projects";
import { useRoute } from "./hooks/useRoute";
import "./index.scss";

function App() {
  const { path, navigate } = useRoute();
  const [chatOpen, setChatOpen] = useState<boolean>(false);
  const [resumeOpen, setResumeOpen] = useState<boolean>(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [activeVideo, setActiveVideo] = useState<ActiveVideoState | null>(null);
  const [heroAskVisible, setHeroAskVisible] = useState<boolean>(true);
  const heroAskRef = useRef<HTMLButtonElement>(null);

  // Observe Hero "Ask my AI twin" CTA so mobile floating FAB only appears once hero scrolls away
  useEffect(() => {
    if (path !== "/") {
      setHeroAskVisible(false);
      return;
    }

    const target = heroAskRef.current;
    if (!target || typeof IntersectionObserver === "undefined") {
      setHeroAskVisible(false);
      return;
    }

    setHeroAskVisible(true);
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setHeroAskVisible(entry.isIntersecting);
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, [path]);

  const handleSelectVideo = (
    video: VideoWalkthrough,
    projectTitle: string,
    mode: "pip" | "theater" = "pip"
  ) => {
    setActiveVideo({ video, projectTitle, mode });
  };

  const handleToggleVideoMode = () => {
    setActiveVideo((prev) =>
      prev ? { ...prev, mode: prev.mode === "pip" ? "theater" : "pip" } : null
    );
  };

  return (
    <div className="main-container">
      <Navigation
        currentPath={path}
        onNavigate={navigate}
        onAskChetan={() => setChatOpen(true)}
        onOpenResume={() => setResumeOpen(true)}
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
      />

      <main>
        {path === "/projects" ? (
          <MoreProjects onNavigate={navigate} />
        ) : (
          <>
            <Main
              onAskChetan={() => setChatOpen(true)}
              onOpenResume={() => setResumeOpen(true)}
              onSelectVideo={handleSelectVideo}
              askButtonRef={heroAskRef}
            />
            <ProofStrip />
            <FeaturedProjects
              onSelectVideo={handleSelectVideo}
              onNavigate={navigate}
            />
            <Expertise />
            <Timeline />
            <Contact />
          </>
        )}
      </main>

      <Footer />

      <VideoPlayerOverlay
        activeVideo={activeVideo}
        onClose={() => setActiveVideo(null)}
        onToggleMode={handleToggleVideoMode}
      />

      <ResumeModal
        open={resumeOpen}
        onClose={() => setResumeOpen(false)}
      />

      <ChatWidget
        open={chatOpen}
        setOpen={setChatOpen}
        pipActive={activeVideo?.mode === "pip"}
        hideMobileFab={heroAskVisible || mobileMenuOpen || Boolean(activeVideo)}
      />
    </div>
  );
}

export default App;
