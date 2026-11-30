import Link from "next/link";
import type { ProductCardData } from "@/lib/content";

export function ProductCard({ product }: { product: ProductCardData }) {
  return <article className="group min-w-0"><Link href={product.href} className="block overflow-hidden bg-[#1b1b20]"><img src={product.image} alt={product.title} loading="lazy" className="aspect-[4/5] w-full object-cover transition duration-500 group-hover:scale-[1.03]" /></Link><div className="pt-3"><Link href={product.href} className="text-sm font-semibold leading-6 hover:text-[#829f25]">{product.title}</Link><div className="mt-2 flex flex-wrap gap-2 text-sm"><span className="font-bold">{product.price || ""}</span>{product.oldPrice && <del className="text-neutral-500">{product.oldPrice}</del>}</div></div></article>;
}
