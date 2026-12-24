import { ContributionsPage } from "@/components/pages";
import { pageMeta } from "@/components/seo";
import { profile, ui } from "@/data/content";

export const metadata = pageMeta("pt", "/contributions/", `${ui.pt.contributions} | ${profile.name}`, ui.pt.contribText);
export default function Page() {
  return <ContributionsPage lang="pt" />;
}
