import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CollectionView } from "@/components/sites/genz/PageView";
import { getPage, routeParams } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => routeParams("/collections/");
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return { title: getPage(`/collections/${slug}`)?.title || "Sản phẩm" };
}
export default async function CollectionPage({ params }: Props) {
  const { slug } = await params;
  const page = getPage(`/collections/${slug}`);
  if (!page) notFound();
  return <CollectionView page={page} />;
}
