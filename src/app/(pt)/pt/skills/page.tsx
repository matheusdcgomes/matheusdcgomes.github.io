import { SkillsPage } from "@/components/pages";
import { pageMeta } from "@/components/seo";
import { profile, ui } from "@/data/content";

export const metadata = pageMeta("pt", "/skills/", `${ui.pt.evidence} | ${profile.name}`, ui.pt.evidenceText);
export default function Page() {
  return <SkillsPage lang="pt" />;
}
