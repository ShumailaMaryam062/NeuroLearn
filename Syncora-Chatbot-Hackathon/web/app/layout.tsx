import type { Metadata, Viewport } from "next";
import "./globals.css";
import { GlobalProvider } from "@/context/GlobalContext";
import { AgentTraceProvider } from "@/context/AgentTraceContext";
import ThemeScript from "@/components/ThemeScript";
import ServiceWorkerRegistration from "@/components/ServiceWorkerRegistration";
import GlobalAgentTrace from "@/components/GlobalAgentTrace";
import AppShell from "@/components/AppShell";

export const viewport: Viewport = {
  themeColor: "#a855f7",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  title: "NeuroLearn - AI Learning Companion",
  description: "Personalized learning through Agentic AI for Pakistani students. PCTB curriculum aligned with Urdu support.",
  manifest: "/manifest.json",
  applicationName: "NeuroLearn",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "NeuroLearn",
  },
  formatDetection: {
    telephone: false,
  },
  icons: {
    icon: [
      { url: "/icons/icon-192x192.svg", sizes: "192x192", type: "image/svg+xml" },
      { url: "/icons/icon-512x512.svg", sizes: "512x512", type: "image/svg+xml" },
    ],
    apple: [
      { url: "/icons/icon-source.svg", sizes: "any", type: "image/svg+xml" },
    ],
  },
  keywords: ["education", "AI tutor", "Pakistan", "PCTB", "learning", "Urdu", "offline learning"],
  authors: [{ name: "NeuroLearn Team" }],
  category: "education",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <ThemeScript />
        <link rel="apple-touch-icon" href="/icons/icon-source.svg" />
        <link rel="icon" type="image/svg+xml" href="/icons/icon-192x192.svg" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="NeuroLearn" />
      </head>
      <body>
        <GlobalProvider>
          <AgentTraceProvider>
            <ServiceWorkerRegistration />
            <GlobalAgentTrace />
            <AppShell>{children}</AppShell>
          </AgentTraceProvider>
        </GlobalProvider>
      </body>
    </html>
  );
}
