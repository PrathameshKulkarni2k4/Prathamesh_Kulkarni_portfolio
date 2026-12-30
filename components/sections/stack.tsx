import React from "react";
import { SectionLabel } from "@/components/ui/section-label";
import { Reveal } from "@/components/ui/reveal";
import { skillGroups } from "@/lib/data";

export const Stack = () => {
  return (
    <section id="stack" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <SectionLabel index="03">Stack</SectionLabel>
          <h2 className="mt-5 text-3xl font-semibold tracking-[-0.02em] text-ink sm:text-4xl">
            What I work with.
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {skillGroups.map((group, i) => (
            <Reveal key={group.title} delay={Math.min(i, 4) * 0.04}>
              <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-faint">
                {group.title}
              </h3>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-line bg-surface px-2.5 py-1 text-xs text-muted"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
