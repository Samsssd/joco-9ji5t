import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Tagrandmerelareinedesputes45 — Le site fan d'Éric & Ramzy",
  description: "Sketchs cultes en vidéo, biographie détaillée et anecdotes inédites d'Éric et Ramzy réunis sur un seul site. Plongez dans l'univers du duo comique le plus culte de France.",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="fr">
      <body>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
