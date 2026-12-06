import React, { useEffect, useRef, useState } from "react";
import { Download, X, FileText } from "lucide-react";
import {
  EXPERIENCE,
  PROFILE,
  RESUME_DOWNLOAD_FILENAME,
  RESUME_PDF_URL,
  SKILL_PILLARS,
} from "../data/portfolio";
import { FLAGSHIP_PROJECTS } from "../data/projects";
import "../assets/styles/ResumeModal.scss";

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

function ResumeModal({ open, onClose }: ResumeModalProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const canvasHostRef = useRef<HTMLDivElement>(null);
  const [pageCount, setPageCount] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(false);
  const [useHtmlFallback, setUseHtmlFallback] = useState<boolean>(false);
  const [renderTick, setRenderTick] = useState<number>(0);

  // Close on Escape and lock body scroll while open
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  // Re-render canvases cleanly on resize so mobile/desktop fit container width
  useEffect(() => {
    if (!open) return;
    let timer: ReturnType<typeof setTimeout> | null = null;
    const onResize = () => {
      if (timer) clearTimeout(timer);
      timer = setTimeout(() => setRenderTick((t) => t + 1), 160);
    };
    window.addEventListener("resize", onResize);
    return () => {
      if (timer) clearTimeout(timer);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  // Render every page of public/resume.pdf onto stacked devicePixelRatio canvases
  useEffect(() => {
    if (!open) return;
    let cancelled = false;
    let activeRenderTasks: Array<{ cancel: () => void }> = [];

    const renderPdf = async () => {
      const host = canvasHostRef.current;
      const scroller = scrollContainerRef.current;
      if (!host || !scroller) return;

      setLoading(true);
      setUseHtmlFallback(false);

      try {
        const pdfjs = await import("pdfjs-dist/build/pdf");
        if (pdfjs.GlobalWorkerOptions) {
          pdfjs.GlobalWorkerOptions.workerSrc = `${process.env.PUBLIC_URL || ""}/pdf.worker.min.js`;
        }

        const loadingTask = pdfjs.getDocument(RESUME_PDF_URL);
        const pdf = await loadingTask.promise;
        if (cancelled) return;

        setPageCount(pdf.numPages);
        host.innerHTML = "";

        const availableWidth = Math.max(280, scroller.clientWidth - 32);
        const dpr = Math.min(window.devicePixelRatio || 1, 2);

        for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
          if (cancelled) return;
          const page = await pdf.getPage(pageNum);
          if (cancelled) return;

          const baseViewport = page.getViewport({ scale: 1 });
          const targetWidth = Math.min(availableWidth, 780);
          const cssScale = targetWidth / baseViewport.width;
          const viewport = page.getViewport({ scale: cssScale * dpr });

          const pageWrap = document.createElement("div");
          pageWrap.className = "resume-pdf-page";

          const canvas = document.createElement("canvas");
          canvas.width = Math.floor(viewport.width);
          canvas.height = Math.floor(viewport.height);
          canvas.style.width = `${Math.floor(viewport.width / dpr)}px`;
          canvas.style.height = `${Math.floor(viewport.height / dpr)}px`;
          canvas.setAttribute("aria-label", `Resume page ${pageNum} of ${pdf.numPages}`);

          pageWrap.appendChild(canvas);
          host.appendChild(pageWrap);

          const ctx = canvas.getContext("2d");
          if (ctx) {
            const renderTask = page.render({ canvasContext: ctx, viewport });
            activeRenderTasks.push(renderTask);
            await renderTask.promise;
          }
        }
        if (!cancelled) setLoading(false);
      } catch {
        if (!cancelled) {
          setUseHtmlFallback(true);
          setLoading(false);
        }
      }
    };

    renderPdf();

    return () => {
      cancelled = true;
      activeRenderTasks.forEach((task) => {
        try {
          task.cancel();
        } catch {
          // ignore cancellation errors
        }
      });
    };
  }, [open, renderTick]);

  if (!open) return null;

  return (
    <div
      className="resume-modal"
      role="dialog"
      aria-modal="true"
      aria-label="Chetan Chandane Resume Preview"
    >
      <div className="resume-modal__backdrop" onClick={onClose} aria-hidden="true" />

      <div className="resume-modal__dialog">
        {/* Sticky modal controls */}
        <header className="resume-modal__header">
          <div className="resume-modal__title">
            <FileText size={16} />
            <div>
              <strong>Chetan Chandane — Resume</strong>
              {pageCount > 0 && !useHtmlFallback && (
                <span>{pageCount} {pageCount === 1 ? "page" : "pages"}</span>
              )}
            </div>
          </div>

          <div className="resume-modal__actions">
            <a
              href={RESUME_PDF_URL}
              download={RESUME_DOWNLOAD_FILENAME}
              className="btn btn--primary resume-modal__download"
            >
              <Download size={14} />
              <span>Download PDF</span>
            </a>

            <button
              type="button"
              className="resume-modal__close"
              onClick={onClose}
              aria-label="Close resume preview"
            >
              <X size={18} />
            </button>
          </div>
        </header>

        {/* Scrollable multi-page body (native iOS/Android vertical scrolling) */}
        <div className="resume-modal__body" ref={scrollContainerRef}>
          {loading && !useHtmlFallback && (
            <div className="resume-modal__status">Loading resume PDF…</div>
          )}

          {!useHtmlFallback && (
            <div ref={canvasHostRef} className="resume-modal__pages" />
          )}

          {useHtmlFallback && (
            <div className="resume-html-fallback">
              <div className="resume-html-fallback__head">
                <h2>{PROFILE.name}</h2>
                <p>
                  AI Engineer · Production Agents, Multi-Tenant RAG &amp; Evals ·{" "}
                  {PROFILE.email}
                </p>
              </div>

              <div className="resume-html-fallback__section">
                <h3>Flagship AI Systems</h3>
                {FLAGSHIP_PROJECTS.map((proj) => (
                  <div key={proj.id} className="resume-html-fallback__item">
                    <strong>{proj.name}</strong> — {proj.tagline}
                    <p>{proj.kpis.map((k) => `${k.value} ${k.label}`).join(" · ")}</p>
                  </div>
                ))}
              </div>

              <div className="resume-html-fallback__section">
                <h3>Experience</h3>
                {EXPERIENCE.map((exp) => (
                  <div key={exp.id} className="resume-html-fallback__item">
                    <strong>
                      {exp.role}, {exp.company}
                    </strong>{" "}
                    ({exp.dates})
                    <ul>
                      {exp.highlights.map((h) => (
                        <li key={h}>{h}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <div className="resume-html-fallback__section">
                <h3>Core Stack</h3>
                {SKILL_PILLARS.map((pillar) => (
                  <p key={pillar.index}>
                    <strong>{pillar.title}:</strong> {pillar.items.join(", ")}
                  </p>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default ResumeModal;
