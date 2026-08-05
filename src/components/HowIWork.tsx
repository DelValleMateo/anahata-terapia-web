"use client";

import Image from "next/image";
import { useRef, useEffect, useState } from "react";

const steps = [
  {
    number: "01",
    title: "Te escucho",
    text: "Empezamos con una conversación para entender qué te trae y cómo estás hoy.",
  },
  {
    number: "02",
    title: "Hago un diagnóstico",
    text: "Evalúo tu caso de forma personalizada para identificar qué necesitás realmente.",
  },
  {
    number: "03",
    title: "Elijo tu terapia",
    text: "Te propongo la terapia más adecuada y armamos juntos el camino a seguir.",
  },
];

export default function HowIWork() {
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);
  const [leftInView, setLeftInView] = useState(false);
  const [rightInView, setRightInView] = useState(false);

  useEffect(() => {
    const makeObserver = (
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

    const obs1 = makeObserver(leftRef.current, setLeftInView);
    const obs2 = makeObserver(rightRef.current, setRightInView);
    return () => {
      obs1?.disconnect();
      obs2?.disconnect();
    };
  }, []);

  return (
    <section
      id="como-trabajo"
      className="py-24 md:py-32 bg-[#f4ede2] overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Left: Image */}
          <div
            ref={leftRef}
            className={`relative transition-all duration-700 ${
              leftInView
                ? "opacity-100 translate-x-0"
                : "opacity-0 -translate-x-10"
            }`}
          >
            <div className="relative rounded-2xl overflow-hidden aspect-[4/5] shadow-xl">
              <Image
                src="/fotomia.jpg"
                alt="Beatriz Timone - Terapeuta Holística"
                fill
                className="object-cover object-center"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#4a3f34]/20 to-transparent" />
            </div>

            {/* Decorative circle */}
            <div className="absolute -top-4 -left-4 w-20 h-20 rounded-full bg-[#c2a36b]/20 -z-10" />
          </div>

          {/* Right: Content */}
          <div
            ref={rightRef}
            className={`transition-all duration-700 ${
              rightInView
                ? "opacity-100 translate-x-0"
                : "opacity-0 translate-x-10"
            }`}
          >
            <p className="text-[#7a5010] text-[13px] font-semibold tracking-[0.25em] uppercase mb-4">
              Cómo trabajo
            </p>
            <h2 className="text-[#1e1208] text-2xl sm:text-3xl md:text-4xl font-bold mb-6 leading-snug">
              Primero el diagnóstico,
              <br />
              después la terapia
            </h2>
            <p className="text-[#3d2d1e] text-lg leading-relaxed mb-10">
              Antes de cualquier sesión, hago un diagnóstico energético para
              entender dónde está el desequilibrio, si es físico, emocional o
              en el espacio donde vivís.
              <br />
              <br />
              Con esa información integro las terapias que mejor se adaptan a
              lo que estás atravesando. No hay recetas fijas. Hay personas
              reales con necesidades reales.
            </p>

            {/* Steps */}
            <div className="flex flex-col gap-6">
              {steps.map((step, i) => (
                <div
                  key={step.number}
                  className={`flex gap-5 items-start transition-all duration-600 ${
                    rightInView
                      ? "opacity-100 translate-x-0"
                      : "opacity-0 translate-x-8"
                  }`}
                  style={{
                    transitionDelay: rightInView ? `${i * 120 + 200}ms` : "0ms",
                  }}
                >
                  {/* Number */}
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-[#8a6f5c]/10 border border-[#c2a36b]/40 flex items-center justify-center">
                    <span className="text-[#7a5010] text-sm font-bold">
                      {step.number}
                    </span>
                  </div>
                  <div>
                    <h3 className="text-[#1e1208] text-xl font-bold mb-1">
                      {step.title}
                    </h3>
                    <p className="text-[#3d2d1e] text-[15px] leading-relaxed">
                      {step.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
