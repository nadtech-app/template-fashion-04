import { readFileSync } from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import routes from "@/data/routes.json";

type Page = { route: string; title: string; bodyClass: string; html: string };
type Props = { params: Promise<{ slug?: string[] }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return routes.map((r) => ({ slug: r === "/" ? [] : r.slice(1).split("/") }));
}

function load(slug?: string[]): Page {
  const route = "/" + (slug ?? []).map(decodeURIComponent).join("/");
  if (!routes.includes(route)) notFound();
  const file = route === "/" ? "index" : route.slice(1).replaceAll("/", "__");
  return JSON.parse(readFileSync(path.join(process.cwd(), "src/data/pages", `${file}.json`), "utf8"));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: load((await params).slug).title };
}

// Original theme markup + scripts are injected as-is; links are plain <a>, so every nav is a full load and scripts run.
export default async function Page({ params }: Props) {
  const page = load((await params).slug);
  const html = `<script>document.body.className=${JSON.stringify(page.bodyClass)}</script>${page.html}`;
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
