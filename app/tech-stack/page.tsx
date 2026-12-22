import type { Metadata } from "next";
import { HomeLink } from "@/components/HomeLink";
import { site } from "@/content/site";
import { variants } from "@/content/variants";
import { Reveal } from "@/components/Reveal";
import { SkillLegend, TechChip } from "@/components/TechIcon";
import { ArrowLeft } from "@/components/ui";

export const metadata: Metadata = {
  title: `Tech Stack — ${site.name}`,
  description: `Tools and technologies ${site.name} uses, grouped by area.`,
  alternates: { canonical: "/tech-stack" },
};

const RANK = { daily: 0, core: 1, familiar: 3 } as const;

/** Most-used first, then unrated, then the ones only learned or touched. */
function sortByLevel(items: string[]) {
  const rank = (n: string) => {
    const level = site.skillLevels[n]?.level;
    return level ? RANK[level] : 2;
  };
  return [...items].sort((a, b) => rank(a) - rank(b));
}

/** Every skill named on the site that no group lists yet: project tags, experience, the home pages' skills and stack. */
function ungrouped() {
  const grouped = new Set(site.tech.flatMap((g) => g.items));
  const aliases = new Set(["Supabase (PostgreSQL)", "Linux", "Google Workspace"]); // shown as Supabase + PostgreSQL, Linux VPS, and the Google apps one by one
  // Model APIs stay on the projects that use them; the list shows Claude Code, not every API.
  const hidden = new Set(["OpenAI API", "Claude API", "Tavily"]);
  const used = [
    ...site.projects.flatMap((p) => p.tags),
    ...site.experience.flatMap((j) => j.tech ?? []),
    ...Object.values(variants).flatMap((v) => (v.skills ?? []).flatMap((g) => g.items)),
    ...site.stack.flatMap((g) => g.items),
  ];
  return [...new Set(used)].filter((n) => !grouped.has(n) && !aliases.has(n) && !hidden.has(n));
}

export default function TechStackPage() {
  const other = ungrouped();
  const groups = other.length ? [...site.tech, { category: "Other", items: other }] : site.tech;
  return (
    <main id="main" className="mx-auto max-w-6xl px-4 pb-20 pt-10 sm:px-6 sm:pt-14 lg:px-8">
      <HomeLink
        className="group inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-ink"
      >
        <ArrowLeft className="size-3.5 transition-transform group-hover:-translate-x-0.5" />
        Back to home
      </HomeLink>

      <h1 className="mt-8 text-[clamp(2.25rem,6vw,3.75rem)] font-semibold leading-none tracking-[-0.03em]">
        Tech stack
      </h1>
      <p className="mt-4 max-w-xl text-lg text-muted">
        The tools and technologies behind the projects on this site, grouped by area.
      </p>
      <div className="mt-6">
        <SkillLegend />
      </div>

      <div className="mt-12 divide-y divide-line border-y border-line">
        {groups.map((group) => (
          <Reveal key={group.category}>
            <section
              aria-labelledby={`tech-${group.category}`}
              className="grid gap-4 py-7 md:grid-cols-12 md:gap-8"
            >
              <h2
                id={`tech-${group.category}`}
                className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-muted md:col-span-3 md:pt-2"
              >
                {group.category}
              </h2>
              <ul className="flex flex-wrap gap-2 md:col-span-9">
                {sortByLevel(group.items).map((name) => (
                  <li key={name}>
                    <TechChip name={name} size="md" />
                  </li>
                ))}
              </ul>
            </section>
          </Reveal>
        ))}
      </div>
    </main>
  );
}
