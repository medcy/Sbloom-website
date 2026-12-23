import React, { useEffect } from "react";
import {
  Links,
  Meta,
  Outlet,
  Scripts,
  useLocation,
} from "react-router";
import { Navbar } from "./components/layout/Navbar";
import { Footer } from "./components/layout/Footer";
import { BloomTransition } from "./components/common/BloomTransition";
import { GoldenLotusCursor } from "./components/common/GoldenLotusCursor";
import "./index.css";

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    // When redirecting or navigating to any page, always start from the top
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

const INFLUENCER_PORTAL_PREFIXES = [
  "/auth",
  "/admin",
  "/client",
  "/dashboard",
  "/campaigns",
  "/applications",
  "/collaborations",
  "/deliverables",
  "/earnings",
  "/performance",
  "/profile",
  "/notifications",
  "/settings",
  "/support",
];

function isInfluencerPortalRoute(pathname: string): boolean {
  return INFLUENCER_PORTAL_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
  );
}

export function Layout({ children }: { children: React.ReactNode }) {
  const { pathname } = useLocation();
  const hideSbloomChrome = isInfluencerPortalRoute(pathname);

  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <Links />
      </head>
      <body>
        <ScrollToTop />
        <BloomTransition />
        <GoldenLotusCursor />
        <div className="app-layout">
          {!hideSbloomChrome && <Navbar />}
          <main style={{ flex: 1 }}>
            {children}
          </main>
          {!hideSbloomChrome && <Footer />}
        </div>
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return <Outlet />;
}
