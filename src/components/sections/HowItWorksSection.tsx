interface Step {
  title: string;
  desc: string;
  bullets?: string[];
  bg: string;
  hoverGlow: string;
}
const steps: Step[] = [
  {
    title: "Choose a subscription",
    desc: "Pick from 10 supported subscriptions.",
    bullets: ["beta version", "More subscriptions coming soon"],
    bg: "bg-[#5FAD05]",
    hoverGlow: "hover:shadow-[#5cb85c]/50",
  },
  {
    title: "Join a verified group",
    desc: "Get matched with trusted members in a verified shared plan",
    bullets: ["KYC-checked and safe"],
    bg: "bg-[#0CAD98]",
    hoverGlow: "hover:shadow-[#20c9b1]/50",
  },
  {
    title: "Pay less every month",
    desc: "Auto-split payments. Manage everything from one elegant dashboard. Save up to 70%.",
    bg: "bg-[#731396]",
    hoverGlow: "hover:shadow-[#8b2fc9]/50",
  },
];
export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="relative overflow-hidden border-b-[4px] border-white py-20 sm:py-28"
      style={{
        background: "linear-gradient(180deg, #0a0a0a 0%, #100620 60%, #0a0a0a 100%)",
      }}
    >
   
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <p className="text-xs uppercase tracking-[0.25em] text-neutral-400 reveal">
          How it works
        </p>
        <h2 className="mt-4 max-w-3xl text-3xl font-extrabold leading-tight text-white sm:text-5xl reveal">
          Three steps. Real savings.
        </h2>
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
          {steps.map((s, i) => (
            <article
              key={s.title}
              className={`reveal group relative flex  flex-col justify-end overflow-hidden rounded-2xl p-7 shadow-xl ${s.bg} ${s.hoverGlow} transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl `}
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              {/* subtle decorative gradient */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-black/20 opacity-60" />
              <div className="relative">
                <h3 className="text-xl font-bold text-white sm:text-2xl">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/90">
                  {s.desc}
                </p>
                {s.bullets && (
                  <ul className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-white/85">
                    {s.bullets.map((b) => (
                      <li key={b} className="inline-flex items-center gap-1.5">
                        <span className="h-1.5 w-1.5 rounded-full bg-white/90" />
                        {b}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}