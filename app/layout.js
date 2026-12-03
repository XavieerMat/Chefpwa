import { DM_Serif_Display, Space_Grotesk } from "next/font/google";
import Feedback from "@/components/Feedback";
import Header from "@/components/Header";
import "./globals.css";

const grotesk = Space_Grotesk({
  variable: "--font-grotesk",
  subsets: ["latin"],
});

const serifDisplay = DM_Serif_Display({
  variable: "--font-serif-display",
  weight: "400",
  subsets: ["latin"],
});

export const metadata = {
  title: {
    default: "Chef · Recetas del mundo",
    template: "%s · Chef",
  },
  description: "Descubre recetas de todo el mundo con TheMealDB",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    title: "Chef",
    statusBarStyle: "default",
  },
  icons: {
    icon: "/images/icons/icon-192x192.png",
    apple: "/images/icons/icon-152x152.png",
  },
};

export const viewport = {
  themeColor: "#C8F031",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es" className={`${grotesk.variable} ${serifDisplay.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">
        <Header />
        <main className="mx-auto w-full max-w-6xl flex-1 px-4 pb-28 pt-8 sm:pb-12 sm:pt-12">{children}</main>
        <footer className="border-t-2 border-line bg-ink text-paper">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-6 pb-24 text-xs uppercase tracking-widest sm:flex-row sm:pb-6">
            <span className="font-display text-2xl normal-case tracking-normal">Chef.</span>
            <span>
              Recetas e imágenes de{" "}
              <a href="https://www.themealdb.com" target="_blank" rel="noreferrer" className="underline decoration-brand decoration-2 underline-offset-4 hover:text-brand">
                TheMealDB
              </a>
            </span>
          </div>
        </footer>
        <Feedback />
      </body>
    </html>
  );
}
