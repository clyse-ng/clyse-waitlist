import { Badge } from "../ui/Badge";
import { Button } from "../ui/Button";
const rows = [
  { plan: "Spotify Premium", note: "Verified shared plan", original: "₦2,800", clyse: "₦2,800", save: "-85%" },
  { plan: "Netflix Premium", note: "Verified shared plan", original: "₦7,000", clyse: "₦1,050", save: "-85%" },
  { plan: "YouTube Premium", note: "Verified shared plan", original: "₦2,800", clyse: "₦467", save: "-83%" },
  { plan: "Apple One Family", note: "Verified shared plan", original: "₦4,500", clyse: "₦750", save: "-83%" },
];
export function SavingsSection() {
  return (
    <section
      id="savings"
      className="relative overflow-hidden border-t border-white/5 bg-[#0a0a0a] py-20 sm:py-28"
    >
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <p className="text-xs uppercase tracking-[0.25em] text-neutral-400 reveal">
          Real savings
        </p>
        <h2 className="mt-4 max-w-3xl text-3xl font-extrabold leading-tight text-white sm:text-5xl reveal">
          See exactly how much you save.
        </h2>
        <div className="mt-10 overflow-hidden rounded-2xl border border-white/10 bg-neutral-950/80 reveal">
          {/* Table header */}
          <div className="grid grid-cols-12 gap-2 border-b border-white/10 px-5 py-4 text-[10px] uppercase tracking-[0.18em] text-neutral-500 sm:px-7 sm:text-xs">
            <div className="col-span-5">Plan</div>
            <div className="col-span-3 text-right sm:text-left">Original</div>
            <div className="col-span-2 text-right sm:text-left">Clyse it</div>
            <div className="col-span-2 text-right">You save</div>
          </div>
          {/* Rows */}
          {rows.map((r, i) => (
            <div
              key={i}
              className="grid grid-cols-12 items-center gap-2 border-b border-white/5 px-5 py-4 transition-colors duration-300 hover:bg-white/[0.03] sm:px-7"
              style={{ animationDelay: `${i * 80}ms` }}
            >
              <div className="col-span-5">
                <p className="text-sm font-semibold text-white">{r.plan}</p>
                <p className="text-xs text-neutral-500">{r.note}</p>
              </div>
              <div className="col-span-3 text-right text-sm text-neutral-500 line-through sm:text-left">
                {r.original}
              </div>
              <div className="col-span-2 text-right text-sm font-semibold text-white sm:text-left">
                {r.clyse}
              </div>
              <div className="col-span-2 flex justify-end">
                <Badge variant="tealStrong">{r.save}</Badge>
              </div>
            </div>
          ))}
          {/* Footer total */}
          <div className="flex flex-row items-center justify-between gap-4 bg-white/[0.03] px-4 py-5 sm:px-7">
            <div>
              <p className="text-[10px] uppercase tracking-wider text-neutral-500 sm:text-xs">
                Avg monthly savings
              </p>
              <p className="mt-1 flex items-baseline gap-1 sm:gap-2">
                <span className="text-xl font-extrabold text-white sm:text-3xl">
                  ₦15,000
                </span>
                <span className="text-xs text-neutral-500 sm:text-sm">/ month</span>
              </p>
            </div>
            <a href="#waitlist" className="shrink-0">
              <Button variant="solid" className="px-4 py-2 text-xs sm:px-6 sm:py-3 sm:text-sm">
                Start saving <span aria-hidden className="text-sm leading-none">↗</span>
              </Button>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}