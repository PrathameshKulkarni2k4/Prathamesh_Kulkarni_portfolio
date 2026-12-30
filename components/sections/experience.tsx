import React from "react";
import { SectionLabel } from "@/components/ui/section-label";
import { Reveal } from "@/components/ui/reveal";
import { timeline } from "@/lib/data";

export const Experience = () => {
  return (
    <section id="experience" className="bg-surface py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <SectionLabel index="02">Experience</SectionLabel>
          <h2 className="mt-5 text-3xl font-semibold tracking-[-0.02em] text-ink sm:text-4xl">
            Work and education.
          </h2>
        </Reveal>

        <ol className="mt-10 space-y-8 border-l border-line pl-6">
          {timeline.map((item, i) => (
            <Reveal as="li" key={`${item.title}-${item.period}`} delay={i * 0.03}>
              <div className="relative">
                <span className="absolute -left-[31px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-surface bg-accent" />
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-base font-semibold text-ink">
                    {item.title}
                    {item.label && (
                      <span className="ml-2 rounded-full bg-accentSoft px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-accent">
                        {item.label}
                      </span>
                    )}
                  </h3>
                  <span className="font-mono text-xs text-faint">
                    {item.period}
                  </span>
                </div>
                <p className="mt-0.5 text-sm font-medium text-muted">
                  {item.org}
                </p>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
                  {item.detail}
                </p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
};
