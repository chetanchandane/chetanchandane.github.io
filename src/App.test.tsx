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

test("renders landing page with 4 flagship projects and hides archive projects", () => {
  render(<App />);

  expect(screen.getByRole("heading", { name: /Chetan Chandane/i })).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: "RAG Data Plane" })).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: "Agent Gate" })).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: "Agent Sidecar" })).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: "Triage AI" })).toBeInTheDocument();

  // Archive projects should not appear on the landing page
  expect(screen.queryByText(/BhartiX/i)).not.toBeInTheDocument();
  expect(screen.queryByText(/California Housing/i)).not.toBeInTheDocument();
});

test("expands project walkthrough drawer and opens PiP / Theater player with speed controls", () => {
  render(<App />);

  // Expand Agent Gate walkthroughs via its Watch Walkthroughs CTA
  const walkthroughButtons = screen.getAllByRole("button", { name: /Watch Walkthroughs/i });
  fireEvent.click(walkthroughButtons[0]);

  const videoCard = screen.getByRole("button", {
    name: /R1–R4 Deterministic Acceptance Pipeline/i,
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

  const viewResumeBtn = screen.getByRole("button", { name: /View Resume/i });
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
