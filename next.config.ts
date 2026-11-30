import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  // Italian is the canonical language across all routes. Sending Content-Language: it
  // (combined with <html lang="it"> in app/layout.tsx) tells Chrome's auto-translate
  // to offer translation for non-Italian-speaking visitors on every page.
  headers: async () => [
    {
      source: "/:path*",
      headers: [{ key: "Content-Language", value: "it" }],
    },
  ],
  redirects: async () => [
    // Legal pages live in the app (single source of truth, notice v2026-10-27).
    { source: "/privacy", destination: "https://app.crowdia.ai/legal/privacy", permanent: true },
    { source: "/termini", destination: "https://app.crowdia.ai/legal/terms", permanent: true },
    { source: "/cookie", destination: "https://app.crowdia.ai/legal/cookie", permanent: true },
    {
      source: "/partners",
      destination: "/circuits",
      permanent: true,
    },
    {
      source: "/partners/:path*",
      destination: "/circuits",
      permanent: true,
    },
  ],
};

export default nextConfig;
