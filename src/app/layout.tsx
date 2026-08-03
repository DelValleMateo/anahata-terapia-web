import type { Metadata } from "next";
import { Work_Sans } from "next/font/google";
import "./globals.css";

const workSans = Work_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-work-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Anahata Terapia | Terapias energéticas y sanación holística",
  description:
    "Terapias holísticas online para personas, mascotas y espacios. Diagnóstico personalizado y sesiones a medida. Reiki, Flores de Bach, Péndulo Hebreo, Tameana, Radiestesia y Domoterapia.",
  keywords: [
    "terapias holísticas",
    "reiki online",
    "flores de Bach",
    "péndulo hebreo",
    "tameana",
    "radiestesia",
    "domoterapia",
    "sanación energética",
    "Beatriz Timone",
    "Anahata Terapia",
  ],
  authors: [{ name: "Beatriz Timone" }],
  openGraph: {
    title: "Anahata Terapia | Terapias energéticas y sanación holística",
    description:
      "Terapias holísticas online para personas, mascotas y espacios. Diagnóstico personalizado y sesiones a medida.",
    type: "website",
    locale: "es_AR",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={workSans.variable}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
