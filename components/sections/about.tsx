import React from "react";
import { SectionLabel } from "@/components/ui/section-label";
import { Reveal } from "@/components/ui/reveal";
import { beyond, profile } from "@/lib/data";

const facts = [
  { k: "Currently", v: `${profile.currentRole} at ${profile.currentCompany}` },
  { k: "Based in", v: profile.location },
  {
    k: "Education",
    v: "B.Tech CSE, DKTE Society's Textile & Engineering Institute (2022 — 2026)",
  },
  { k: "Focus", v: "Full-stack engineering, applied ML & Generative AI" },
];

export const About = () => {
  return (
    <section id="about" className="bg-surface py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <SectionLabel index="04">About</SectionLabel>
        </Reveal>

        <div className="mt-6 grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <Reveal>
              <h2 className="text-balance text-3xl font-semibold leading-tight tracking-[-0.02em] text-ink sm:text-4xl">
                Strong fundamentals,{" "}
                <span className="font-serif italic text-accent">
                  shipped software
                </span>
                .
              </h2>
              <p className="mt-5 text-base leading-relaxed text-muted">
                {profile.intro}
              </p>
            </Reveal>

            <Reveal delay={0.08}>
              <h3 className="mt-10 font-mono text-[11px] uppercase tracking-[0.18em] text-faint">
                Also worth knowing
              </h3>
              <ul className="mt-3 space-y-2">
                {beyond.map((b) => (
                  <li key={b} className="flex gap-2 text-sm text-muted">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                    {b}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <div className="lg:col-span-5">
            <Reveal delay={0.1}>
              <dl className="divide-y divide-line rounded-lg border border-line bg-bg">
                {facts.map((f) => (
                  <div key={f.k} className="px-5 py-4">
                    <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-faint">
                      {f.k}
                    </dt>
                    <dd className="mt-1 text-sm text-ink">{f.v}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};
