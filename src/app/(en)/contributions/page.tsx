import { ContributionsPage } from "@/components/pages";
import { pageMeta } from "@/components/seo";
import { profile, ui } from "@/data/content";

export const metadata = pageMeta("en", "/contributions/", `${ui.en.contributions} | ${profile.name}`, ui.en.contribText);
export default function Page() {
  return <ContributionsPage lang="en" />;
}
