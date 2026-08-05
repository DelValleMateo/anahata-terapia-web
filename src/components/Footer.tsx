"use client";

import { useState, useEffect } from "react";

export default function Footer() {
  const [year, setYear] = useState<number | null>(null);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  const handleWhatsApp = () => {
    if (typeof window !== "undefined") {
      window.open(
        "https://wa.me/5493446400072?text=Hola%20Beatriz%2C%20me%20gustar%C3%ADa%20consultar%20sobre%20tus%20terapias",
        "_blank"
      );
    }
  };

  const handleInstagram = () => {
    if (typeof window !== "undefined") {
      window.open("https://instagram.com/anahataterapia_", "_blank");
    }
  };

  return (
    <footer className="bg-[#4a3f34] text-[#f4ede2] py-14">
      <div className="max-w-6xl mx-auto px-6">
        {/* Top row */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-10 pb-10 border-b border-[#f4ede2]/10">
          {/* Brand */}
          <div className="text-center md:text-left">
            <p className="text-[22px] font-medium text-[#f4ede2] mb-1">
              Anahata Terapia
            </p>
            <p className="text-[#d8cab8] text-sm mb-1">
              Terapias holísticas online · Personas, mascotas y espacios
            </p>
            <div className="flex items-center justify-center md:justify-start gap-1.5">
              <svg
                className="w-3.5 h-3.5 text-[#c2a36b] flex-shrink-0"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
              </svg>
              <span className="text-[#d8cab8]/70 text-xs">
                Gualeguaychú, Entre Ríos · Argentina
              </span>
            </div>
          </div>

          {/* Social links */}
          <div className="flex items-center gap-4">
            <button
              id="footer-whatsapp-btn"
              onClick={handleWhatsApp}
              aria-label="WhatsApp"
              className="w-10 h-10 rounded-full border border-[#f4ede2]/20 flex items-center justify-center text-[#d8cab8] hover:text-white hover:border-[#c2a36b] hover:bg-[#c2a36b]/10 transition-all duration-300"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                <path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.554 4.118 1.528 5.845L.057 23.071a.5.5 0 0 0 .612.612l5.226-1.471A11.954 11.954 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.88 0-3.643-.513-5.151-1.404l-.368-.22-3.785 1.065 1.065-3.785-.22-.368A9.951 9.951 0 0 1 2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
              </svg>
            </button>
            <button
              id="footer-instagram-btn"
              onClick={handleInstagram}
              aria-label="Instagram"
              className="w-10 h-10 rounded-full border border-[#f4ede2]/20 flex items-center justify-center text-[#d8cab8] hover:text-white hover:border-[#c2a36b] hover:bg-[#c2a36b]/10 transition-all duration-300"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
              </svg>
            </button>
          </div>
        </div>

        {/* Bottom row */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-center">
          <p className="text-[#d8cab8] text-sm">
            © {year ?? new Date().getFullYear()} Anahata Terapia. Todos los derechos reservados.
          </p>
          <p className="text-[#d8cab8]/60 text-xs">
            Hecho con ❤️ para el bienestar
          </p>
        </div>
      </div>
    </footer>
  );
}
