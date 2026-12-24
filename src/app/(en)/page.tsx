import { HomePage } from "@/components/pages";
import { homeTitle, pageMeta, PersonData } from "@/components/seo";
import { profile } from "@/data/content";

export const metadata = pageMeta("en", "/", homeTitle("en"), profile.intro.en);
export default function Page() {
  return <><PersonData lang="en" /><HomePage lang="en" /></>;
}
