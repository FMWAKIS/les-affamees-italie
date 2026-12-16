import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Les Affamées d’Italie",
  description: "Commandez vos plats préférés en quelques clics.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}