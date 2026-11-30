import content from "@/data/content.json";

export type ProductCardData = { title: string; href: string; image: string; images?: string[]; price?: string; oldPrice?: string };
export type PageData = {
  route: string; title: string; type: string; heading?: string; slides?: { title: string; eyebrow: string; image: string; href: string; copy: string }[];
  sections?: { title: string; copy: string; href: string; products: ProductCardData[]; tiles: { title: string; image: string; href: string }[] }[];
  articles?: { title: string; href: string; image: string; excerpt?: string }[]; heroImage?: string; products?: ProductCardData[];
  images?: string[]; price?: string; oldPrice?: string; description?: string; related?: ProductCardData[];
  date?: string; cover?: string; body?: string; blocks?: { kind: string; text: string }[]; channels?: { title: string; value: string; href: string }[];
  faqs?: { question: string; answer: string }[];
};
export const pages = content as PageData[];
export const getPage = (route: string) => pages.find((page) => page.route === route);
export const routeParams = (prefix: string) => pages
  .filter((page) => page.route.startsWith(prefix))
  .map((page) => ({ slug: page.route.slice(prefix.length).split("/")[0] }));
export const products = pages.flatMap((page) => page.products ?? []);
export const articles = pages.filter((page) => page.type === "article");
