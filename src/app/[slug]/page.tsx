import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleView, ProductView, ContentView } from "@/components/sites/genz/PageView";
import { getPage, pages } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return pages.filter((page) => page.route.split("/").filter(Boolean).length === 1).map((page) => ({ slug: page.route.slice(1) }));
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return { title: getPage(`/${slug}`)?.heading || getPage(`/${slug}`)?.title || "GENZ" };
}
export default async function RootContentPage({ params }: Props) {
  const { slug } = await params;
  const page = getPage(`/${slug}`);
  if (!page) notFound();
  if (page.type === "product") return <ProductView page={page} />;
  if (page.type === "article") return <ArticleView page={page} />;
  return <ContentView page={page} />;
}
