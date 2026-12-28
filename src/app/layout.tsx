import type { Metadata } from "next";
import { Geist, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://pip-cam-page.vercel.app"
  ),
  title: "PiP Cam — Widget de Câmera Flutuante Inteligente",
  description:
    "Sobreposição de webcam Picture-in-Picture sempre visível, desenvolvida com Python e PyQt6. Interface Studio Dark, 5 formatos geométricos, áudio reativo e atalhos globais.",
  keywords: [
    "pip cam",
    "picture-in-picture",
    "webcam overlay",
    "streaming",
    "pyqt6",
    "python",
    "câmera flutuante",
    "overlay webcam windows",
  ],
  openGraph: {
    title: "PiP Cam — Widget de Câmera Flutuante Inteligente",
    description:
      "Sobreposição de webcam sempre visível com Studio Dark, borda reativa ao áudio, modo Avatar e atalhos globais para Windows.",
    type: "website",
    images: [
      {
        url: "/images/screenshots/camera-sidebar-expandida.png",
        width: 948,
        height: 571,
        alt: "Interface Studio Dark do PiP Cam",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "PiP Cam — Widget de Câmera Flutuante Inteligente",
    description:
      "Sobreposição de webcam sempre visível com Studio Dark, borda reativa ao áudio, modo Avatar e atalhos globais para Windows.",
    images: ["/images/screenshots/camera-sidebar-expandida.png"],
  },
};

const themeInitScript = `
(function () {
  try {
    var theme = localStorage.getItem("pipcam-theme");
    var root = document.documentElement;
    if (theme === "light") {
      root.classList.remove("dark");
      root.classList.add("light");
    } else {
      root.classList.remove("light");
      root.classList.add("dark");
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`dark ${geistSans.variable} ${jetbrainsMono.variable} antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-screen flex flex-col" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
