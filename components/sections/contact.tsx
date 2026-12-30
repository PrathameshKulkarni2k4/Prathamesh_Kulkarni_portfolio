import React from "react";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { SectionLabel } from "@/components/ui/section-label";
import { Reveal } from "@/components/ui/reveal";
import { profile } from "@/lib/data";

const socials = [
  { name: "GitHub", href: profile.github },
  { name: "LinkedIn", href: profile.linkedin },
  { name: "LeetCode", href: profile.leetcode },
];

export const Contact = () => {
  return (
    <section id="contact" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <SectionLabel index="05">Contact</SectionLabel>
        </Reveal>

        <div className="mt-6 grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <Reveal>
              <h2 className="text-balance text-[clamp(2rem,4.5vw,3.25rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-ink">
                Let&apos;s talk about{" "}
                <span className="font-serif italic text-accent">
                  what you&apos;re building
                </span>
                .
              </h2>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-muted">
                I&apos;m building software at {profile.currentCompany} in Pune
                and I&apos;m {profile.availability.toLowerCase()}. If you want
                to talk about a role, a project or a collaboration, email is the
                fastest way to reach me — I reply to everything.
              </p>
            </Reveal>

            <Reveal delay={0.06}>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-1.5 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-white transition hover:bg-ink/90"
                >
                  <Mail className="h-4 w-4" /> {profile.email}
                </a>
                <a
                  href={profile.resume}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-5 py-2.5 text-sm font-medium text-ink transition hover:border-ink"
                >
                  Download resume <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-5">
            <Reveal delay={0.1}>
              <dl className="divide-y divide-line rounded-lg border border-line bg-surface">
                <div className="flex items-start gap-3 px-5 py-4">
                  <Phone className="mt-0.5 h-4 w-4 text-accent" />
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-faint">
                      Phone
                    </dt>
                    <dd className="mt-0.5 text-sm text-ink">
                      {profile.phone}
                    </dd>
                  </div>
                </div>
                <div className="flex items-start gap-3 px-5 py-4">
                  <MapPin className="mt-0.5 h-4 w-4 text-accent" />
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-faint">
                      Location
                    </dt>
                    <dd className="mt-0.5 text-sm text-ink">
                      {profile.location}
                    </dd>
                  </div>
                </div>
                <div className="px-5 py-4">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-faint">
                    Elsewhere
                  </dt>
                  <dd className="mt-1.5 flex flex-wrap gap-4 text-sm">
                    {socials.map((s) => (
                      <a
                        key={s.name}
                        href={s.href}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-muted hover:text-ink"
                      >
                        {s.name} <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    ))}
                  </dd>
                </div>
              </dl>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};
