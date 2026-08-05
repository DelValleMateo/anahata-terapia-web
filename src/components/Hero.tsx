"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

export default function Hero() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 100);
    return () => clearTimeout(t);
  }, []);

  const handleWhatsApp = () => {
    window.open(
      "https://wa.me/5493446400072?text=Hola%20Beatriz%2C%20me%20gustar%C3%ADa%20consultar%20sobre%20tus%20terapias",
      "_blank"
    );
  };

  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.pexels.com/photos/1166209/pexels-photo-1166209.jpeg?auto=compress&cs=tinysrgb&w=1920"
          alt="Campo de lavanda al atardecer transmitiendo calma y naturaleza"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        {/* Overlay suave centrado */}
        <div className="absolute inset-0 bg-[#ece3d6]/50" />
      </div>

      {/* Content — centrado */}
      <div className="relative z-10 w-full max-w-3xl mx-auto px-5 sm:px-6 py-28 md:py-40 text-center">
        {/* Eyebrow */}
        <p
          className={`text-[#3d0000] text-[13px] font-light tracking-[0.3em] uppercase mb-6 transition-all duration-700 ${
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
          style={{ transitionDelay: "100ms" }}
        >
          Terapias Holísticas
        </p>

        {/* Title */}
        <h1
          className={`text-[#4a3f34] text-3xl sm:text-4xl md:text-5xl lg:text-[52px] font-bold leading-tight mb-6 transition-all duration-700 ${
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
          style={{ transitionDelay: "250ms" }}
        >
          Tu bienestar no tiene una sola respuesta.{" "}
          Por eso trabajo con vos para encontrar la tuya.
        </h1>

        {/* Subtitle */}
        <p
          className={`text-[#3d2d1e] text-base md:text-xl mb-4 leading-relaxed transition-all duration-700 ${
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
          style={{ transitionDelay: "400ms" }}
        >
          Terapias holísticas online para personas, mascotas y espacios.
          <br />
          <span className="text-[#7a5010] font-semibold">
            Diagnóstico personalizado · Sesiones a medida.
          </span>
        </p>

        {/* Location badge */}
        <div
          className={`flex items-center justify-center gap-2 mb-8 transition-all duration-700 ${
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
          style={{ transitionDelay: "480ms" }}
        >
          <svg
            className="w-4 h-4 text-[#c2a36b] flex-shrink-0"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
          </svg>
          <span className="text-[#4a3f34] text-sm font-semibold tracking-wide">
            Gualeguaychú, Entre Ríos · Argentina
          </span>
        </div>

        {/* CTA */}
        <div
          className={`flex justify-center transition-all duration-700 ${
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
          style={{ transitionDelay: "550ms" }}
        >
          <button
            id="hero-whatsapp-btn"
            onClick={handleWhatsApp}
            className="group relative flex items-center gap-3 bg-[#4a3f34] text-white px-8 py-4 rounded-full text-[15px] font-medium overflow-hidden transition-all duration-300 hover:bg-[#6b5343] hover:shadow-lg hover:shadow-[#8a6f5c]/30 hover:-translate-y-0.5 active:translate-y-0"
          >
            {/* Shimmer effect */}
            <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
            {/* WhatsApp icon */}
            <svg
              className="w-5 h-5 flex-shrink-0"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
              <path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.554 4.118 1.528 5.845L.057 23.071a.5.5 0 0 0 .612.612l5.226-1.471A11.954 11.954 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.88 0-3.643-.513-5.151-1.404l-.368-.22-3.785 1.065 1.065-3.785-.22-.368A9.951 9.951 0 0 1 2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
            </svg>
            Escribime por WhatsApp
          </button>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className={`absolute bottom-10 left-1/2 -translate-x-1/2 z-10 transition-all duration-700 ${
          mounted ? "opacity-100" : "opacity-0"
        }`}
        style={{ transitionDelay: "900ms" }}
      >
        <div className="flex flex-col items-center gap-2 animate-bounce">
          <span className="text-[#8a6f5c] text-xs tracking-widest uppercase">
            Scroll
          </span>
          <svg
            className="w-4 h-4 text-[#8a6f5c]"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </div>
      </div>
    </section>
  );
}
