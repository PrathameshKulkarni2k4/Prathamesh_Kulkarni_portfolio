"use client";
import React from "react";
import { ArrowUpRight, Mail } from "lucide-react";
import { profile, proof } from "@/lib/data";
import { avatar } from "@/lib/avatar";

export const Hero = () => {
  return (
    <section id="top" className="relative overflow-hidden pt-16">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-60" />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-16 pt-16 sm:pt-24">
        <div className="flex items-center gap-3">
          <img
            src={avatar}
            alt="Prathamesh Kulkarni"
            width={44}
            height={44}
            className="h-11 w-11 rounded-full border border-line object-cover"
          />
          <span className="flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1.5">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-pulse-dot rounded-full bg-emerald-500" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
            </span>
            <span className="font-mono text-[11px] uppercase tracking-wider text-muted">
              {profile.availability}
              <span className="hidden sm:inline"> · {profile.location}</span>
            </span>
          </span>
        </div>

        <p className="mt-8 font-mono text-xs uppercase tracking-[0.2em] text-faint">
          {profile.name} — {profile.currentRole} at {profile.currentCompany}
        </p>

        <h1 className="mt-4 max-w-4xl text-balance text-[clamp(2.4rem,6.5vw,4.5rem)] font-semibold leading-[1.02] tracking-[-0.03em] text-ink">
          Full-stack products, with{" "}
          <span className="font-serif italic text-accent">AI</span> where it
          earns its place.
        </h1>

        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
          {profile.pitch}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href={profile.resume}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-white transition hover:bg-ink/90"
          >
            Download resume <ArrowUpRight className="h-4 w-4" />
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-5 py-2.5 text-sm font-medium text-ink transition hover:border-ink"
          >
            <Mail className="h-4 w-4" /> Email me
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 px-2 py-2.5 text-sm font-medium text-muted transition hover:text-ink"
          >
            GitHub
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 px-2 py-2.5 text-sm font-medium text-muted transition hover:text-ink"
          >
            LinkedIn
          </a>
        </div>

        <dl className="mt-14 grid max-w-3xl grid-cols-2 gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-4">
          {proof.map((item) => (
            <div key={item.label} className="bg-surface px-5 py-4">
              <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-faint">
                {item.label}
              </dt>
              <dd className="mt-1 text-2xl font-semibold tracking-tight text-ink">
                {item.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};
