import { useEffect } from "react";
import {
  isRouteErrorResponse,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
} from "react-router";

import type { Route } from "./+types/root";
// Inlined into the page so the first paint does not wait on a second request.
import styles from "./app.css?inline";

const SITE_URL = "https://fikrialwan.com";
const TITLE = "Fikri Alwan Ramadhan | Product Engineer in Jakarta, Indonesia";
const DESCRIPTION =
  "Fikri Alwan Ramadhan is a Product Engineer in Jakarta, Indonesia with 5 years in web and mobile development. He builds with Go, React, Next.js, and Flutter.";
const SOCIAL_IMAGE = `${SITE_URL}/og-image.png`;

export const links: Route.LinksFunction = () => [
  // The two fonts the first screen needs; the other weights load when used.
  { rel: "preload", href: "/fonts/dela-gothic-one.woff2", as: "font", type: "font/woff2", crossOrigin: "anonymous" },
  { rel: "preload", href: "/fonts/zen-maru-gothic-500.woff2", as: "font", type: "font/woff2", crossOrigin: "anonymous" },
  { rel: "canonical", href: `${SITE_URL}/` },
  { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
  { rel: "icon", type: "image/png", href: "/favicon-96x96.png", sizes: "96x96" },
  { rel: "shortcut icon", href: "/favicon.ico" },
  { rel: "apple-touch-icon", sizes: "180x180", href: "/apple-touch-icon.png" },
  { rel: "manifest", href: "/site.webmanifest" },
];

// Structured data: tells search engines and AI assistants who this page is about.
const person = {
  "@type": "Person",
  "@id": `${SITE_URL}/#person`,
  name: "Fikri Alwan Ramadhan",
  alternateName: ["Fikri Alwan", "Fikri"],
  url: `${SITE_URL}/`,
  image: `${SITE_URL}/profile.webp`,
  jobTitle: "Product Engineer",
  description:
    "Product engineer with 5 years of experience in web and mobile development, working with Go, React, Next.js, and Flutter.",
  email: "mailto:fikrialwanr@gmail.com",
  address: { "@type": "PostalAddress", addressLocality: "Jakarta", addressCountry: "ID" },
  worksFor: { "@type": "Organization", name: "SUN Energy" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "Tanjungpura University" },
  sameAs: ["https://www.linkedin.com/in/fikri-alwan/", "https://github.com/fikrialwan"],
  knowsAbout: [
    "Product engineering",
    "Web development",
    "Mobile development",
    "TypeScript",
    "JavaScript",
    "Go",
    "Dart",
    "React",
    "Next.js",
    "React Router",
    "Astro",
    "Flutter",
    "PostgreSQL",
    "Model Context Protocol (MCP) servers",
    "Claude Code",
    "CI/CD",
    "End-to-end testing",
  ],
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    person,
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: "Fikri Alwan Ramadhan",
      inLanguage: "en",
      publisher: { "@id": person["@id"] },
    },
    {
      "@type": "ProfilePage",
      "@id": `${SITE_URL}/#profile`,
      url: `${SITE_URL}/`,
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: "en",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      mainEntity: { "@id": person["@id"] },
      dateModified: "2026-11-28",
    },
  ],
};

export const meta: Route.MetaFunction = () => [
  { charSet: "utf-8" },
  { title: TITLE },
  { name: "description", content: DESCRIPTION },
  { name: "viewport", content: "width=device-width, initial-scale=1" },
  { name: "author", content: "Fikri Alwan Ramadhan" },
  { name: "robots", content: "index, follow, max-image-preview:large, max-snippet:-1" },
  { name: "apple-mobile-web-app-title", content: "Fikri Alwan Ramadhan" },
  { name: "theme-color", content: "#2ec4b6" },
  { property: "og:type", content: "profile" },
  { property: "og:site_name", content: "Fikri Alwan Ramadhan" },
  { property: "og:locale", content: "en_US" },
  { property: "og:url", content: `${SITE_URL}/` },
  { property: "og:title", content: TITLE },
  { property: "og:description", content: DESCRIPTION },
  { property: "og:image", content: SOCIAL_IMAGE },
  { property: "og:image:width", content: "1200" },
  { property: "og:image:height", content: "630" },
  { property: "og:image:alt", content: "Fikri Alwan Ramadhan, Product Engineer in Jakarta, Indonesia" },
  { property: "profile:first_name", content: "Fikri Alwan" },
  { property: "profile:last_name", content: "Ramadhan" },
  { name: "twitter:card", content: "summary_large_image" },
  { name: "twitter:site", content: "@fikrialwan" },
  { name: "twitter:title", content: TITLE },
  { name: "twitter:description", content: DESCRIPTION },
  { name: "twitter:image", content: SOCIAL_IMAGE },
  { "script:ld+json": structuredData },
];

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <Meta />
        <Links />
        <style dangerouslySetInnerHTML={{ __html: styles }} />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  // Production only: a service worker in dev would serve stale modules.
  useEffect(() => {
    if (import.meta.env.PROD && "serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(() => undefined);
    }
  }, []);

  // The click effects (Sakuga VFX, MIT, vendored) are decoration: fetch them once the page is
  // idle so they never compete with the first paint. A plain script, not a module.
  useEffect(() => {
    const load = () => {
      const script = document.createElement("script");
      script.src = "/sakuga/button.js";
      script.async = true;
      document.body.appendChild(script);
    };
    if ("requestIdleCallback" in window) {
      const id = window.requestIdleCallback(load, { timeout: 3000 });
      return () => window.cancelIdleCallback(id);
    }
    const id = setTimeout(load, 1200);
    return () => clearTimeout(id);
  }, []);

  return <Outlet />;
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  let message = "Oops!";
  let details = "An unexpected error occurred.";
  let stack: string | undefined;

  if (isRouteErrorResponse(error)) {
    message = error.status === 404 ? "404" : "Error";
    details =
      error.status === 404
        ? "The requested page could not be found."
        : error.statusText || details;
  } else if (import.meta.env.DEV && error && error instanceof Error) {
    details = error.message;
    stack = error.stack;
  }

  return (
    <main className="pt-16 p-4 container mx-auto">
      <h1>{message}</h1>
      <p>{details}</p>
      {stack && (
        <pre className="w-full p-4 overflow-x-auto">
          <code>{stack}</code>
        </pre>
      )}
    </main>
  );
}
