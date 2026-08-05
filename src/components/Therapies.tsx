"use client";

import Image from "next/image";
import { useRef, useEffect, useState } from "react";

const therapies = [
  {
    id: "reiki",
    name: "Reiki",
    description:
      "El Reiki trabaja con la energía del universo para liberar bloqueos que muchas veces se acumulan sin que lo notemos. Dolor que no cede, angustia sin explicación, cansancio que no se va con descanso. El cuerpo habla, el Reiki ayuda a escucharlo.",
    image: "/reiki.jpeg",
    alt: "Mujer meditando en posición de loto con velas e incienso en un ambiente sereno",
  },
  {
    id: "flores-de-bach",
    name: "Flores de Bach",
    description:
      "Son 38 esencias florales que trabajan sobre los estados emocionales. Cada combinación es completamente personalizada según lo que estás viviendo. No es un producto de góndola, es una herramienta hecha para vos.",
    image: "/floresdebach.jpeg",
    alt: "Frasco de vidrio con gotero entre hierbas naturales sobre una superficie suave",
  },
  {
    id: "pendulo-hebreo",
    name: "Péndulo Hebreo",
    description:
      "Es una herramienta de limpieza energética profunda. Me permite detectar dónde hay un desequilibrio; en el cuerpo físico, en el emocional o en el espiritual. O en el espacio donde vivís o trabajás. Con esa información puedo orientar mejor el trabajo terapéutico.",
    image: "/pendulohebreo.jpeg",
    alt: "Péndulo de cristal violeta colgando sobre una tabla de madera tallada",
  },
  {
    id: "tameana",
    name: "Tameana",
    description:
      "Es una terapia vibracional de sanación energética que trabaja con geometría sagrada y cristales. Actúa en los planos físico, emocional y espiritual, liberando lo que ya no sirve y abriendo espacio para el equilibrio.",
    image: "/tameana.jpg",
    alt: "Cuarzo natural sobre un alféizar iluminado por el sol, evocando tranquilidad",
  },
  {
    id: "radiestesia",
    name: "Radiestesia",
    description:
      "Es la capacidad de detectar energías y campos sutiles. La uso como herramienta de diagnóstico para identificar desequilibrios que no siempre son visibles pero sí perceptibles.",
    image: "/radiestesia.jpeg",
    alt: "Primer plano de una mano tocando suavemente el pasto en un entorno natural",
  },
  {
    id: "domoterapia",
    name: "Domoterapia",
    description:
      "Los espacios donde vivimos y trabajamos también acumulan energía. La Domoterapia trabaja el ambiente para detectar y limpiar esos desequilibrios. Cuando el espacio cambia, las personas que viven en él también cambian.",
    image:
      "https://images.pexels.com/photos/5675466/pexels-photo-5675466.jpeg?auto=compress&cs=tinysrgb&w=800",
    alt: "Sombras de plantas sobre una pared iluminada por el sol en un interior tranquilo",
  },
];

function TherapyCard({
  therapy,
  index,
}: {
  therapy: (typeof therapies)[0];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`group bg-[#f4ede2] rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-2 ${
        inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
      style={{
        transition: `opacity 0.6s ease-out ${index * 80}ms, transform 0.6s ease-out ${index * 80}ms, box-shadow 0.3s ease, translate 0.3s ease`,
      }}
    >
      {/* Image */}
      <div className="relative h-52 overflow-hidden">
        <Image
          src={therapy.image}
          alt={therapy.alt}
          fill
          className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#4a3f34]/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-[#1e1208] text-[22px] font-bold mb-3">
          {therapy.name}
        </h3>
        <p className="text-[#3d2d1e] text-[15px] leading-relaxed">
          {therapy.description}
        </p>
      </div>
    </div>
  );
}

export default function Therapies() {
  const headerRef = useRef<HTMLDivElement>(null);
  const [headerInView, setHeaderInView] = useState(false);

  useEffect(() => {
    const el = headerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHeaderInView(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="terapias" className="py-24 md:py-32 bg-[#ece3d6]">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div
          ref={headerRef}
          className={`text-center mb-16 transition-all duration-700 ${
            headerInView
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-8"
          }`}
        >
          <p className="text-[#7a5010] text-[13px] font-semibold tracking-[0.25em] uppercase mb-4">
            Las terapias
          </p>
          <h2 className="text-[#1e1208] text-2xl sm:text-3xl md:text-4xl font-bold mb-5">
            Lo que puedo ofrecerte
          </h2>
          <p className="text-[#3d2d1e] text-lg max-w-xl mx-auto leading-relaxed">
            Cada terapia tiene su propósito. No las uso todas con todos: elijo
            la que corresponde según tu diagnóstico.
          </p>
          {/* Decorative line */}
          <div className="flex items-center justify-center gap-3 mt-8">
            <div className="h-[1px] w-12 bg-[#c2a36b]" />
            <div className="w-1.5 h-1.5 rounded-full bg-[#c2a36b]" />
            <div className="h-[1px] w-12 bg-[#c2a36b]" />
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {therapies.map((therapy, index) => (
            <TherapyCard key={therapy.id} therapy={therapy} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
