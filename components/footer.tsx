import React from "react";
import { profile } from "@/lib/data";

export const Footer = () => {
  return (
    <footer className="border-t border-line bg-surface">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-6 py-6 text-sm text-muted">
        <span>
          © {new Date().getFullYear()} {profile.name}
        </span>
        <span className="font-mono text-xs text-faint">
          Built with Next.js and Tailwind CSS
        </span>
      </div>
    </footer>
  );
};
