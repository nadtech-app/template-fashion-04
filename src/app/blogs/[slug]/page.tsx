import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlogView } from "@/components/sites/genz/PageView";
import { getPage, routeParams } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => routeParams("/blogs/");
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return { title: getPage(`/blogs/${slug}`)?.title || "Journal" };
}
export default async function BlogPage({ params }: Props) {
  const { slug } = await params;
  const page = getPage(`/blogs/${slug}`);
  if (!page) notFound();
  return <BlogView page={page} />;
}
