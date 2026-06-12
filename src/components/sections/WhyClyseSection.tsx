interface Feature {
  num: string;
  title: string;
  desc: string;
}
const features: Feature[] = [
  {
    num: "01",
    title: "Smart group matching",
    desc: "AI algorithm that pairs you with verified, reliable members in seconds. No more incomplete group chats.",
  },
  {
    num: "02",
    title: "Secure shared payments",
    desc: "Escrow-backed auto-split billing. Makes sure nobody forgets to pay. If someone defaults, we cover the slot immediately.",
  },
  {
    num: "03",
    title: "Management Dashboard",
    desc: "Track every subscription, payment, and savings goal in one beautifully designed interface.",
  },
  {
    num: "04",
    title: "Public and private groups",
    desc: "Want to share with your friends? No Problem! Don't have any friends? No Problem at all. Split subscriptions instantly.",
  },
  {
    num: "05",
    title: "Dispute resolution",
    desc: "Have any disputes concerning your subscription? Reach out to customer services and get refunded immediately!",
  },
  {
    num: "06",
    title: "Dispute resolution in seconds",
    desc: "Escrow-backed auto-split billing. If someone stops paying, we cover the slot instantly.",
  },
];
export function WhyClyseSection() {
  return (
    <section
      id="why-clyse"
      className="relative overflow-hidden border-t border-white py-20 sm:py-28"
      style={{
        background: "linear-gradient(180deg, #150a25 0%, #0d0618 60%, #0a0a0a 100%)",
      }}
    >
      <div className="purple-glow-top absolute inset-x-0 top-0 h-1/2" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <p className="text-xs uppercase tracking-[0.25em] text-neutral-400 reveal">
          Why Clyse it
        </p>
        <h2 className="mt-4 max-w-3xl text-3xl font-extrabold leading-tight text-white sm:text-5xl reveal">
          Subscription costs are{" "}
            <span className="font-display bg-gradient-to-r from-[#CAE3FF] to-[#7C36D8] bg-clip-text text-transparent">broken</span> 
        </h2>
        <p className="mt-5 max-w-2xl text-sm text-neutral-400 sm:text-base reveal">
          People already share subscriptions informally through friends and group chats. Clyse makes it organized, secure, and simple
        </p>
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <article
              key={f.num}
              className="hover-lift reveal group relative rounded-2xl border border-white/10 bg-[#282828] p-6 backdrop-blur"
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              <span className="font-display absolute right-5 top-4 text-2xl text-neutral-500 transition-colors duration-300 group-hover:text-violet-400">
                {f.num}
              </span>
              <h3 className="mt-10 text-base font-semibold text-white sm:text-lg">
                {f.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-neutral-400">
                {f.desc}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}