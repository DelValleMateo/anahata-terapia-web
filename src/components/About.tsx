"use client";

import Image from "next/image";
import { useRef, useEffect, useState } from "react";

export default function About() {
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);
  const [leftInView, setLeftInView] = useState(false);
  const [rightInView, setRightInView] = useState(false);

  useEffect(() => {
    const makeObs = (
      el: HTMLDivElement | null,
      setter: (v: boolean) => void
    ) => {
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setter(true);
            obs.unobserve(el);
          }
        },
        { threshold: 0.2 }
      );
      obs.observe(el);
      return obs;
    };
    const o1 = makeObs(leftRef.current, setLeftInView);
    const o2 = makeObs(rightRef.current, setRightInView);
    return () => {
      o1?.disconnect();
      o2?.disconnect();
    };
  }, []);

  return (
    <section
      id="quien-soy"
      className="py-24 md:py-32 bg-[#f4ede2] overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Left: Content */}
          <div
            ref={rightRef}
            style={{
              opacity: rightInView ? 1 : 0,
              transform: rightInView ? "translateX(0)" : "translateX(-40px)",
              transition: "opacity 0.7s ease-out, transform 0.7s ease-out",
            }}
          >
            <p className="text-[#7a5010] text-[13px] font-semibold tracking-[0.25em] uppercase mb-4">
              Quién soy
            </p>
            <h2 className="text-[#1e1208] text-2xl sm:text-3xl md:text-4xl font-bold mb-2">
              Hola, soy Beatriz Timone
            </h2>
            <div className="h-[2px] w-16 bg-[#c2a36b] mb-6" />

            <p className="text-[#3d2d1e] text-[18px] leading-relaxed mb-8">
              Trabajo con terapias holísticas de forma online, acompañando a
              personas, mascotas y espacios a recuperar su equilibrio.
              <br /><br />
              Lo que me diferencia es que no empiezo por la terapia. Empiezo
              por escucharte y evaluar qué es lo que realmente necesitás.
              Después elijo las herramientas más adecuadas para vos.
              <br /><br />
              Cada sesión es única porque cada persona es única.
            </p>

            {/* Quote */}
            <blockquote className="border-l-4 border-[#c2a36b] pl-5 py-1">
              <p className="text-[#3d2d1e] text-[17px] leading-relaxed">
                No creo en recetas iguales para todos. Por eso antes de
                proponerte cualquier terapia, dedico tiempo a entender tu
                momento. Mi forma de trabajar es directa y respetuosa: te
                explico qué hago, por qué y qué podés esperar.
              </p>
            </blockquote>
          </div>

          {/* Right: Image */}
          <div
            ref={leftRef}
            style={{
              opacity: leftInView ? 1 : 0,
              transform: leftInView ? "translateX(0)" : "translateX(40px)",
              transition: "opacity 0.7s ease-out, transform 0.7s ease-out",
            }}
          >
            <div className="relative">
              <div className="absolute -top-4 -right-4 w-full h-full rounded-2xl bg-[#c2a36b]/15 -z-10" />
              <div className="relative rounded-2xl overflow-hidden aspect-[3/4] shadow-xl">
                <Image
                  src="/anahata.jpg"
                  alt="Anahata Terapia"
                  fill
                  className="object-cover object-top"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#4a3f34]/20 to-transparent" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
