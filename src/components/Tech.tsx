import { icon } from "@/data/content";

// Official logo of the technology. PDF has none, so it gets a plain page drawing.
export function Tech({ name, size = 24, label = false }: { name: string; size?: number; label?: boolean }) {
  const file = icon(name);
  return file
    // eslint-disable-next-line @next/next/no-img-element
    ? <img className="tech" src={`/icons/${file}.svg`} alt={label ? name : ""} title={label ? name : undefined} width={size} height={size} />
    : <svg className="tech" viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true"><path d="M6 2.5h8l4.500 4.500v14.500H6zM14 2.500V7h4.500M9 12h6M9 16h6" /></svg>;
}
