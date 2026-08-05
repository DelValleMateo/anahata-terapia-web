"use client";

import Image from "next/image";
import { useRef, useEffect, useState } from "react";

export default function Contact() {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          obs.unobserve(el);
        }
      },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const handleWhatsApp = () => {
    window.open(
      "https://wa.me/5493446400072?text=Hola%20Beatriz%2C%20me%20gustar%C3%ADa%20consultar%20sobre%20tus%20terapias",
      "_blank"
    );
  };

  const handleInstagram = () => {
    window.open("https://instagram.com/anahataterapia_", "_blank");
  };

  return (
    <section
      id="contacto"
      className="relative py-24 md:py-36 overflow-hidden"
    >
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.pexels.com/photos/16408396/pexels-photo-16408396.jpeg?auto=compress&cs=tinysrgb&w=1920"
          alt="Sombras suaves sobre una pared texturizada en tonos beige, creando una atmósfera serena"
          fill
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-[#ece3d6]/85" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
        <div
          ref={ref}
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? "translateY(0)" : "translateY(32px)",
            transition: "opacity 0.8s ease-out, transform 0.8s ease-out",
          }}
        >
          <p className="text-[#7a5010] text-[13px] font-semibold tracking-[0.25em] uppercase mb-5">
            Contacto
          </p>
          <h2 className="text-[#1e1208] text-2xl sm:text-3xl md:text-5xl font-bold mb-6 leading-snug">
            Hablemos cuando estés listo
          </h2>

          <div className="flex items-center justify-center gap-3 mb-8">
            <div className="h-[1px] w-12 bg-[#c2a36b]" />
            <div className="w-1.5 h-1.5 rounded-full bg-[#c2a36b]" />
            <div className="h-[1px] w-12 bg-[#c2a36b]" />
          </div>

          <p className="text-[#3d2d1e] text-base md:text-xl leading-relaxed mb-8 max-w-2xl mx-auto">
            Escribime por WhatsApp y conversamos sin compromiso. Te cuento cómo
            trabajo y resolvemos juntos qué es lo que más te conviene.
          </p>

          {/* Location info */}
          <div className="flex items-center justify-center gap-2 mb-10">
            <svg
              className="w-4 h-4 text-[#c2a36b] flex-shrink-0"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
            </svg>
            <span className="text-[#4a3f34] text-sm font-semibold">
              Gualeguaychú, Entre Ríos · Sesiones online para todo el país
            </span>
          </div>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            {/* WhatsApp */}
            <button
              id="contact-whatsapp-btn"
              onClick={handleWhatsApp}
              style={{ transitionDelay: inView ? "200ms" : "0ms" }}
              className={`group relative flex items-center justify-center gap-3 bg-[#8a6f5c] text-white px-8 py-4 rounded-full text-[15px] font-medium overflow-hidden transition-all duration-500 hover:bg-[#6b5343] hover:shadow-xl hover:shadow-[#8a6f5c]/30 hover:-translate-y-1 active:translate-y-0 ${
                inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
            >
              <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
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

            {/* Instagram */}
            <button
              id="contact-instagram-btn"
              onClick={handleInstagram}
              style={{ transitionDelay: inView ? "350ms" : "0ms" }}
              className={`group relative flex items-center justify-center gap-3 bg-transparent border-2 border-[#8a6f5c] text-[#8a6f5c] px-8 py-4 rounded-full text-[15px] font-medium overflow-hidden transition-all duration-500 hover:bg-[#8a6f5c] hover:text-white hover:shadow-xl hover:-translate-y-1 active:translate-y-0 ${
                inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
            >
              <svg
                className="w-5 h-5 flex-shrink-0"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
              </svg>
              Seguime en Instagram
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
