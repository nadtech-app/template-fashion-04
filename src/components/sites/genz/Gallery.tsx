"use client";
import { useState } from "react";

export function Gallery({ images, title }: { images: string[]; title: string }) {
  const [selected, setSelected] = useState(0);
  return <div><img src={images[selected]} alt={title} className="aspect-[4/5] w-full bg-[#17171c] object-cover" />{images.length > 1 && <div className="mt-3 flex gap-2 overflow-x-auto">{images.map((src, index) => <button key={src} onClick={() => setSelected(index)} aria-label={`Ảnh ${index + 1}`} className={`w-16 shrink-0 border-2 ${selected === index ? "border-[#b8e832]" : "border-transparent"}`}><img src={src} alt="" className="aspect-square w-full object-cover" /></button>)}</div>}</div>;
}
