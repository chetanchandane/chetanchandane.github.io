import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";

jest.mock("react-markdown", () => ({
  __esModule: true,
  default: ({ children }: { children: React.ReactNode }) => <>{children}</>,
}));

import App from "./App";

beforeEach(() => {
  window.history.pushState({}, "", "/");
  window.scrollTo = jest.fn();
});

test("renders landing page with 4 flagship projects in order and hides archive projects", () => {
  render(<App />);

  expect(screen.getByRole("heading", { name: /Chetan Chandane/i })).toBeInTheDocument();
  const headings = screen.getAllByRole("heading", { level: 3 }).map((h) => h.textContent);
  expect(headings.slice(0, 4)).toEqual([
    "RAG Data Plane",
    "Agent Gate",
    "Triage AI",
    "Agent Sidecar",
  ]);

  // Agent Sidecar has no walkthrough CTA; only RAG Data Plane (expanded), Agent Gate, and Triage AI have one
  expect(screen.getAllByRole("button", { name: /Walkthrough/i })).toHaveLength(3);

  // Archive projects should not appear on the landing page
  expect(screen.queryByText(/BhartiX/i)).not.toBeInTheDocument();
  expect(screen.queryByText(/California Housing/i)).not.toBeInTheDocument();
});

test("expands project walkthrough drawer and opens PiP / Theater player with speed controls", () => {
  render(<App />);

  // Expand Agent Gate walkthrough via its Watch Walkthrough CTA
  const watchButtons = screen.getAllByRole("button", { name: /Watch Walkthrough/i });
  fireEvent.click(watchButtons[0]);

  const videoCard = screen.getByRole("button", {
    name: /Agent Gate: A Deterministic Regression Gate for LLM Agents/i,
  });
  fireEvent.click(videoCard);

  // Floating PiP dialog appears with playback speed controls
  expect(screen.getByRole("dialog", { name: /Agent Gate/i })).toBeInTheDocument();
  const speed2x = screen.getByRole("button", { name: "2x" });
  fireEvent.click(speed2x);
  expect(speed2x).toHaveAttribute("aria-pressed", "true");

  // Enlarge to Theater mode
  const theaterBtn = screen.getByRole("button", { name: /Enlarge to theater mode/i });
  fireEvent.click(theaterBtn);
  expect(screen.getByRole("dialog", { name: /Agent Gate/i })).toHaveAttribute("aria-modal", "true");

  // Close player
  fireEvent.click(screen.getByRole("button", { name: /Close video player/i }));
  expect(screen.queryByRole("dialog", { name: /Agent Gate/i })).not.toBeInTheDocument();
});

test("opens Resume Preview Modal with Download PDF and Close controls", () => {
  render(<App />);

  const viewResumeBtn = screen.getAllByRole("button", { name: /^Resume$/i })[0];
  fireEvent.click(viewResumeBtn);

  const modal = screen.getByRole("dialog", { name: /Resume Preview/i });
  expect(modal).toBeInTheDocument();
  expect(screen.getByRole("link", { name: /Download PDF/i })).toHaveAttribute(
    "href",
    "/resume.pdf"
  );

  fireEvent.click(screen.getByRole("button", { name: /Close resume preview/i }));
  expect(screen.queryByRole("dialog", { name: /Resume Preview/i })).not.toBeInTheDocument();
});

test("navigates to /projects archive page via More Projects", () => {
  render(<App />);

  const moreLinks = screen.getAllByRole("link", { name: /More Projects/i });
  fireEvent.click(moreLinks[0]);

  expect(window.location.pathname).toBe("/projects");
  expect(screen.getByRole("heading", { name: "More Projects" })).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: /DocStream/i })).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: /BhartiX/i })).toBeInTheDocument();
});
