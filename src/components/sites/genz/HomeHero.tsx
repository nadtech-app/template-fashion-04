"use client";
import Link from "next/link";
import { useEffect, useState } from "react";

type Slide = { title: string; eyebrow: string; image: string; href: string; copy: string };
export function HomeHero({ slides }: { slides: Slide[] }) {
  const [active, setActive] = useState(0);
  useEffect(() => {
    if (slides.length < 2) return;
    const timer = window.setInterval(() => setActive((current) => (current + 1) % slides.length), 6000);
    return () => window.clearInterval(timer);
  }, [slides.length]);
  const slide = slides[active];
  if (!slide) return null;
  return <section className="relative mt-[76px] bg-[#101014] text-white"><div className="relative min-h-[590px] overflow-hidden md:min-h-[720px]"><img src={slide.image} alt="" className="absolute inset-0 size-full object-cover opacity-75" /><div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/20 to-transparent" /><div className="relative mx-auto flex min-h-[590px] max-w-[1280px] flex-col justify-center px-5 md:min-h-[720px] md:px-8"><p className="mb-5 text-xs font-bold uppercase tracking-[.3em] text-[#cbff3f]">{slide.copy}</p><h1 className="max-w-3xl text-5xl font-extrabold uppercase leading-[.98] tracking-[-.05em] md:text-7xl">{slide.title}</h1><p className="mt-5 max-w-lg text-sm leading-7 text-white/80 md:text-base">Engineered for high-velocity city life. Vải kỹ thuật, form dáng nhịp đô thị.</p><Link href={slide.href} className="mt-8 w-fit border border-[#c9ff3e] px-6 py-3 text-xs font-bold uppercase tracking-widest text-[#c9ff3e]">Xem toàn bộ bộ sưu tập</Link></div><div className="absolute bottom-6 right-5 flex gap-2 md:right-10">{slides.map((item, index) => <button key={item.title} aria-label={`Slide ${index + 1}`} onClick={() => setActive(index)} className={`h-1 w-10 ${active === index ? "bg-[#c9ff3e]" : "bg-white/40"}`} />)}</div></div></section>;
}
