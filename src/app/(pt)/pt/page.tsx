import { HomePage } from "@/components/pages";
import { homeTitle, pageMeta, PersonData } from "@/components/seo";
import { profile } from "@/data/content";

export const metadata = pageMeta("pt", "/", homeTitle("pt"), profile.intro.pt);
export default function Page() {
  return <><PersonData lang="pt" /><HomePage lang="pt" /></>;
}
