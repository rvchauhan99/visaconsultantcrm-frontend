import { cn } from "@/lib/utils";

export const cardClass = "rounded-3xl border border-slate-200/90 bg-white shadow-sm";

/** Shared section frame: anchor id, heading with accent line, optional intro. */
export function Section({ id, title, intro, aside, center = false, className, children }) {
  return (
    <section id={id} data-testid={`country-${id}`} className={cn("space-y-6 scroll-mt-24", className)}>
      <div className={cn("flex items-end justify-between gap-4", center && "justify-center text-center")}>
        <div>
          <h2 data-heading className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">{title}</h2>
          <div data-accent className={cn("w-12 h-1 bg-visa rounded-full mt-2", center && "mx-auto")} aria-hidden="true" />
          {intro ? <p className="text-xs sm:text-sm text-slate-500 mt-3 leading-relaxed">{intro}</p> : null}
        </div>
        {aside}
      </div>
      {children}
    </section>
  );
}

export function IconTile({ icon: Icon, className }) {
  return (
    <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center shrink-0", className)}>
      <Icon className="w-5 h-5" aria-hidden="true" />
    </div>
  );
}
