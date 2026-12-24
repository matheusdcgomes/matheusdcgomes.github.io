import { ProjectPage } from "@/components/pages";
import { pageMeta } from "@/components/seo";
import { profile, projects } from "@/data/content";

type Props = { params: Promise<{ slug: string }> };
const find = async (params: Props["params"]) => {
  const { slug } = await params;
  return projects.find((p) => p.slug === slug)!;
};

export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));
export async function generateMetadata({ params }: Props) {
  const p = await find(params);
  return pageMeta("en", `/projects/${p.slug}/`, `${p.name} | ${profile.name}`, p.summary.en, p.slug === "saferoute" ? "/og-saferoute.png" : undefined);
}
export default async function Page({ params }: Props) {
  return <ProjectPage lang="en" project={await find(params)} />;
}
