import { HomeView } from "@/components/sites/genz/PageView";
import { getPage } from "@/lib/content";

export const metadata = { title: "Digital native performance" };

export default function Home() {
  const page = getPage("/");
  return page ? <HomeView page={page} /> : null;
}
