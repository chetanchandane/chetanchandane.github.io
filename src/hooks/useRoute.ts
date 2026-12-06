import { useCallback, useEffect, useState } from "react";

export type AppPath = "/" | "/projects";

function normalizePath(pathname: string): AppPath {
  const cleaned = pathname.replace(/\/+$/, "") || "/";
  return cleaned === "/projects" ? "/projects" : "/";
}

export function useRoute() {
  const [path, setPath] = useState<AppPath>(() =>
    typeof window !== "undefined" ? normalizePath(window.location.pathname) : "/"
  );

  useEffect(() => {
    const onPop = () => {
      setPath(normalizePath(window.location.pathname));
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  const navigate = useCallback((nextPath: AppPath, hashId?: string) => {
    const targetUrl = hashId ? `${nextPath}#${hashId}` : nextPath;
    if (normalizePath(window.location.pathname) !== nextPath) {
      window.history.pushState({}, "", targetUrl);
      setPath(nextPath);
    } else if (hashId) {
      window.history.replaceState({}, "", targetUrl);
    }

    if (hashId) {
      window.requestAnimationFrame(() => {
        setTimeout(() => {
          const el = document.getElementById(hashId);
          if (el) el.scrollIntoView({ behavior: "smooth" });
        }, 40);
      });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, []);

  return { path, navigate };
}
