import { SkillsPage } from "@/components/pages";
import { pageMeta } from "@/components/seo";
import { profile, ui } from "@/data/content";

export const metadata = pageMeta("en", "/skills/", `${ui.en.evidence} | ${profile.name}`, ui.en.evidenceText);
export default function Page() {
  return <SkillsPage lang="en" />;
}
