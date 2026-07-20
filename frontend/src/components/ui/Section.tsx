import type { ReactNode } from "react";
import { cn } from "../../lib/cn";

type SectionProps = {
  id?: string;
  children: ReactNode;
  className?: string;
  /** Background tone. */
  tone?: "default" | "muted";
  /** Remove the inner max-width container (for full-bleed sections). */
  bleed?: boolean;
};

export default function Section({
  id,
  children,
  className,
  tone = "default",
  bleed = false,
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        "py-16 sm:py-24",
        tone === "muted" && "bg-slate-50 dark:bg-slate-900/40",
        className,
      )}
    >
      <div className={cn(!bleed && "mx-auto max-w-7xl px-4 sm:px-6")}>
        {children}
      </div>
    </section>
  );
}
