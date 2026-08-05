import type { Metadata } from "next";
import { Work_Sans } from "next/font/google";
import "./globals.css";
import StructuredData from "@/components/StructuredData";

const workSans = Work_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-work-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Anahata Terapia | Reiki · Flores de Bach · Terapias Holísticas en Gualeguaychú",
  description:
    "Terapias holísticas online y presenciales en Gualeguaychú, Entre Ríos. Reiki, Flores de Bach, Radiestesia, Domoterapia, Péndulo Hebreo y Tameana. Diagnóstico energético personalizado para personas, mascotas y espacios. Beatriz Timone — terapeuta holística.",
  keywords: [
    // Servicios principales
    "terapias holísticas",
    "terapias holísticas online",
    "reiki",
    "reiki online",
    "flores de Bach",
    "flores de bach online",
    "radiestesia",
    "domoterapia",
    "péndulo hebreo",
    "tameana",
    "tameana terapia",
    "sanación energética",
    "terapia energética",
    "equilibrio energético",
    "diagnóstico energético",
    "terapias alternativas",
    "medicina alternativa",
    "bienestar holístico",
    // Con ubicación
    "terapias holísticas Gualeguaychú",
    "reiki Gualeguaychú",
    "flores de Bach Gualeguaychú",
    "radiestesia Gualeguaychú",
    "domoterapia Gualeguaychú",
    "terapeuta holística Gualeguaychú",
    "terapias energéticas Entre Ríos",
    "reiki Entre Ríos",
    "sanación Entre Ríos",
    // Para mascotas y espacios
    "reiki para mascotas",
    "terapias para mascotas",
    "limpieza energética de espacios",
    "limpieza energética del hogar",
    "feng shui energético",
    // Marca
    "Beatriz Timone",
    "Anahata Terapia",
    "anahataterapia",
  ],
  authors: [{ name: "Beatriz Timone" }],
  creator: "Beatriz Timone",
  metadataBase: new URL("https://anahataterapia.com.ar"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Anahata Terapia | Reiki · Flores de Bach · Terapias Holísticas",
    description:
      "Terapias holísticas online y presenciales en Gualeguaychú. Reiki, Flores de Bach, Radiestesia, Domoterapia y más. Diagnóstico personalizado para personas, mascotas y espacios.",
    type: "website",
    locale: "es_AR",
    siteName: "Anahata Terapia",
    url: "https://anahataterapia.com.ar",
  },
  twitter: {
    card: "summary_large_image",
    title: "Anahata Terapia | Terapias Holísticas en Gualeguaychú",
    description:
      "Reiki, Flores de Bach, Radiestesia, Domoterapia y más. Diagnóstico energético personalizado online y presencial en Gualeguaychú, Entre Ríos.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={workSans.variable}>
      <body className="font-sans antialiased">
        <StructuredData />
        {children}
      </body>
    </html>
  );
}
