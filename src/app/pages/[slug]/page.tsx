import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContentView } from "@/components/sites/genz/PageView";
import { getPage, routeParams } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => routeParams("/pages/");
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return { title: getPage(`/pages/${slug}`)?.title || "GENZ" };
}
export default async function ContentPage({ params }: Props) {
  const { slug } = await params;
  const page = getPage(`/pages/${slug}`);
  if (!page) notFound();
  return <ContentView page={page} />;
}
