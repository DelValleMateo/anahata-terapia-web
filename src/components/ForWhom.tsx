"use client";

import Image from "next/image";
import { useRef, useEffect, useState } from "react";

const audiences = [
  {
    id: "personas",
    title: "Personas",
    description:
      "Para quienes sienten que algo no está bien aunque pareciera que todo está normal. Para los que cargan con emociones que no pueden soltar. Para los que buscan sentirse en paz y serenidad, dormir y descansar mejor, dejar la angustia, la culpa, los miedos que no saben por qué están ahí.",
    image: "/personas.jpg",
    alt: "Personas buscando bienestar y equilibrio",
  },
  {
    id: "mascotas",
    title: "Mascotas",
    description:
      "Los animales absorben todo lo que les pasa a las personas de su entorno y el lugar que habitan. Si tu mascota está inquieta, angustiada o con conductas que no entendés, las terapias holísticas también son para ellos.",
    image:
      "https://images.pexels.com/photos/31765791/pexels-photo-31765791.jpeg?auto=compress&cs=tinysrgb&w=800",
    alt: "Perro relajado disfrutando de la luz del sol que entra a una habitación cálida",
  },
  {
    id: "espacios",
    title: "Espacios",
    description:
      "Si en tu casa o trabajo hay una tensión que no se va, si los conflictos se repiten, si algo no cierra, puede haber un desequilibrio energético en el ambiente. Te ayudo a encontrar la causa y restablecer ese equilibrio.",
    image:
      "https://images.pexels.com/photos/13977666/pexels-photo-13977666.jpeg?auto=compress&cs=tinysrgb&w=800",
    alt: "Habitación minimalista con una planta junto a una ventana grande con luz natural suave",
  },
];

function AudienceCard({
  audience,
  index,
}: {
  audience: (typeof audiences)[0];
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
      className={`group bg-[#f4ede2] rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-2`}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(32px)",
        transition: `opacity 0.6s ease-out ${index * 100}ms, transform 0.6s ease-out ${index * 100}ms, box-shadow 0.3s, translate 0.3s`,
      }}
    >
      {/* Image */}
      <div className="relative h-56 overflow-hidden">
        <Image
          src={audience.image}
          alt={audience.alt}
          fill
          className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#4a3f34]/30 to-transparent" />
        {/* Title overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-5">
          <h3 className="text-white text-2xl font-bold drop-shadow-md">
            {audience.title}
          </h3>
        </div>
      </div>

      {/* Description */}
      <div className="p-6">
        <p className="text-[#3d2d1e] text-[15px] leading-relaxed">
          {audience.description}
        </p>
      </div>
    </div>
  );
}

export default function ForWhom() {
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
    <section id="para-quien" className="py-24 md:py-32 bg-[#ece3d6]">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div
          ref={headerRef}
          className="text-center mb-16"
          style={{
            opacity: headerInView ? 1 : 0,
            transform: headerInView ? "translateY(0)" : "translateY(32px)",
            transition: "opacity 0.7s ease-out, transform 0.7s ease-out",
          }}
        >
          <p className="text-[#7a5010] text-[13px] font-semibold tracking-[0.25em] uppercase mb-4">
            Para quién es esto
          </p>
          <h2 className="text-[#1e1208] text-2xl sm:text-3xl md:text-4xl font-bold mb-5">
            Acompaño a quien lo necesite
          </h2>
          <p className="text-[#3d2d1e] text-lg max-w-xl mx-auto leading-relaxed">
            Las terapias energéticas no son solo para personas. También trabajo
            con mascotas y con los espacios que habitás.
          </p>
          <div className="flex items-center justify-center gap-3 mt-8">
            <div className="h-[1px] w-12 bg-[#c2a36b]" />
            <div className="w-1.5 h-1.5 rounded-full bg-[#c2a36b]" />
            <div className="h-[1px] w-12 bg-[#c2a36b]" />
          </div>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {audiences.map((audience, index) => (
            <AudienceCard key={audience.id} audience={audience} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
