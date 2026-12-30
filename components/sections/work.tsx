"use client";
import React, { useMemo, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { SectionLabel } from "@/components/ui/section-label";
import { Reveal } from "@/components/ui/reveal";
import { projects } from "@/lib/data";

const ALL = "All";

export const Work = () => {
  const tags = useMemo(() => {
    const set = new Set<string>();
    projects.forEach((p) => p.tags.forEach((t) => set.add(t)));
    return [ALL, ...Array.from(set)];
  }, []);

  const [active, setActive] = useState(ALL);

  const shown =
    active === ALL
      ? projects
      : projects.filter((p) => p.tags.includes(active));

  return (
    <section id="work" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <SectionLabel index="01">Selected work</SectionLabel>
          <h2 className="mt-5 text-3xl font-semibold tracking-[-0.02em] text-ink sm:text-4xl">
            Things I have shipped.
          </h2>
          <p className="mt-3 max-w-2xl text-muted">
            Ten projects — live products, open source and a couple of personal
            builds. Each links to the code or the demo where one exists.
          </p>
        </Reveal>

        <div
          role="group"
          aria-label="Filter projects by tag"
          className="mt-8 flex flex-wrap items-center gap-2"
        >
          {tags.map((tag) => {
            const isActive = active === tag;
            return (
              <button
                key={tag}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActive(tag)}
                className={`rounded-full border px-3.5 py-1.5 text-sm transition ${
                  isActive
                    ? "border-ink bg-ink text-white"
                    : "border-line bg-surface text-muted hover:border-ink hover:text-ink"
                }`}
              >
                {tag}
              </button>
            );
          })}
          <span className="ml-auto font-mono text-xs text-faint">
            {shown.length} {shown.length === 1 ? "project" : "projects"}
          </span>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {shown.map((p, i) => (
            <Reveal key={p.title} delay={Math.min(i, 4) * 0.05}>
              <article className="flex h-full flex-col rounded-lg border border-line bg-surface p-6 transition hover:border-ink/30">
                <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.18em] text-faint">
                  <span className="text-accent">{p.index}</span>
                  <span>{p.year}</span>
                </div>

                <h3 className="mt-3 text-xl font-semibold text-ink">
                  {p.title}
                </h3>
                <p className="mt-0.5 text-sm text-muted">{p.category}</p>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {p.summary}
                </p>

                <ul className="mt-4 space-y-1.5">
                  {p.outcomes.map((o) => (
                    <li key={o} className="flex gap-2 text-sm text-muted">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                      {o}
                    </li>
                  ))}
                </ul>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {p.stack.map((s) => (
                    <span
                      key={s}
                      className="rounded-full bg-surface2 px-2.5 py-0.5 font-mono text-[11px] text-muted"
                    >
                      {s}
                    </span>
                  ))}
                </div>

                {(p.live || p.repo) && (
                  <div className="mt-auto flex gap-5 border-t border-line pt-4 text-sm font-medium">
                    {p.live && (
                      <a
                        href={p.live}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-accent hover:underline"
                      >
                        Live <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                    {p.repo && (
                      <a
                        href={p.repo}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-muted hover:text-ink"
                      >
                        Code <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                )}
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
