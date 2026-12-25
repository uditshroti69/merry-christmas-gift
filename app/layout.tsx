import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: "Merry Christmas Gift",
  icons: { icon: "/favicon.svg" },
  description: "Open the gift, answer three tiny questions, and get your personalized Christmas wish card.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=Nunito:wght@500;700;800;900&family=Caveat:wght@600;700&display=swap" />
      </head>
      <body>{children}</body>
    </html>
  );
}
