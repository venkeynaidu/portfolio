import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("http://localhost:5443"),
  title: "Garaga Venkatesh | The Darkroom — 3D Full Stack Portfolio",
  description:
    "Cinematic photography darkroom portfolio of Garaga Venkatesh — 6+ years architecting Python (Django, FastAPI), React.js, Apache Kafka, MySQL, Docker & Kubernetes systems.",
  keywords: [
    "Garaga Venkatesh",
    "Full Stack Developer",
    "Python Developer",
    "Django",
    "FastAPI",
    "React.js",
    "Apache Kafka",
    "Kubernetes",
    "Docker",
    "Darkroom Portfolio",
  ],
  authors: [{ name: "Garaga Venkatesh" }],
  openGraph: {
    title: "Garaga Venkatesh | The Darkroom — 3D Portfolio",
    description:
      "6+ years building enterprise Python, FastAPI, React.js, Kafka, and Kubernetes systems.",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/darkroom/scene-01-light.png",
        width: 1376,
        height: 768,
        alt: "Garaga Venkatesh Darkroom Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Garaga Venkatesh | The Darkroom Portfolio",
    description:
      "Scroll-driven photography darkroom portfolio featuring 6+ years of full-stack engineering.",
    images: ["/darkroom/scene-01-light.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#070405",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark h-full antialiased">
      <body className="min-h-full flex flex-col bg-[#070405] text-[#f5efe6] font-sans antialiased selection:bg-red-600 selection:text-white">
        {children}
      </body>
    </html>
  );
}
