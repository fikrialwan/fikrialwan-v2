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
import "./app.css";

export const links: Route.LinksFunction = () => [
  { rel: "preconnect", href: "https://fonts.googleapis.com" },
  {
    rel: "preconnect",
    href: "https://fonts.gstatic.com",
    crossOrigin: "anonymous",
  },
  {
    rel: "stylesheet",
    href: "https://fonts.googleapis.com/css2?family=Dela+Gothic+One&family=Zen+Maru+Gothic:wght@500;700;900&display=swap",
  },
  { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
  { rel: "icon", type: "image/png", href: "/favicon-32x32.png", sizes: "32x32" },
  { rel: "icon", type: "image/png", href: "/favicon-96x96.png", sizes: "96x96" },
  { rel: "shortcut icon", href: "/favicon.ico" },
  { rel: "apple-touch-icon", sizes: "180x180", href: "/apple-touch-icon.png" },
  { rel: "manifest", href: "/site.webmanifest" }
];

export const meta: Route.MetaFunction = () => [
  { title: "Fikri Alwan Ramadhan — Product Engineer" },
  { name: "description", content: "Product Engineer with 5 years in web and mobile, building with Go, React, Next.js, and Flutter. Based in Jakarta, Indonesia." },
  { name: "viewport", content: "width=device-width, initial-scale=1" },
  { name: "apple-mobile-web-app-title", content: "Fikri Alwan Ramadhan" },
  { name: "theme-color", content: "#2ec4b6" },
  { name: "twitter:card", content: "summary_large_image" },
  { name: "twitter:site", content: "@fikrialwan" },
  { name: "twitter:title", content: "Fikri Alwan Ramadhan — Product Engineer" },
  { name: "twitter:description", content: "Product Engineer with 5 years in web and mobile, building with Go, React, Next.js, and Flutter. Based in Jakarta, Indonesia." },
  { name: "twitter:image", content: "/favicon-96x96.png" },
  { name: "og:title", content: "Fikri Alwan Ramadhan — Product Engineer" },
  { name: "og:description", content: "Product Engineer with 5 years in web and mobile, building with Go, React, Next.js, and Flutter. Based in Jakarta, Indonesia." },
  { name: "og:image", content: "/favicon-96x96.png" },
  { name: "og:url", content: "https://fikrialwan.com" },
  { name: "og:type", content: "website" },
  { charSet: "utf-8" },
];

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
        {/* Sakuga VFX core + button (MIT, vendored). Plain script, not a module. */}
        <script src="/sakuga/button.js" defer />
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
