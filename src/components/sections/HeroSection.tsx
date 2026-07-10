import { useState, useEffect } from "react";
import { Badge } from "../ui/Badge";
import { Button } from "../ui/Button";

interface SubRow {
  name: string;
  newPrice: string;
  oldPrice: string;
  save: string;
  progress: number;
}

const subs: SubRow[] = [
  { name: "Youtube Premium", newPrice: "₦467", oldPrice: "₦2,800", save: "Save 70%", progress: 70 },
  { name: "Spotify Family", newPrice: "₦416", oldPrice: "₦2,500", save: "Save 70%", progress: 70 },
  { name: "Canva Pro", newPrice: "₦600", oldPrice: "₦5,500", save: "Save 90%", progress: 90 },
];

const floatingPills = [
  { label: "Spotify family", className: "top-0 left-1/2 -translate-x-1/2 -translate-y-1/2" },
  { label: "Netflix", className: "top-1/2 right-0 translate-x-1/2 -translate-y-1/2" },
  { label: "Apple One", className: "top-1/2 left-0 -translate-x-1/2 -translate-y-1/2" },
];

const heroWords = ["clyse", "slice"];

export function HeroSection() {
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setWordIndex((i) => (i + 1) % heroWords.length);
    }, 2200);
    return () => clearInterval(id);
  }, []);

  return (
    <section id="top" className="relative overflow-hidden pt-28 pb-24 sm:pt-32 sm:pb-32">
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        
        <div className="flex flex-col items-center text-center reveal">
          <Badge className="animate-fade-up">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#00FFB0] animate-pulse-dot" />
            Now in private beta
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#00FFB0] animate-pulse-dot" />
            Join the waitlist
          </Badge>
          <h1 className="mt-7 max-w-4xl text-[40px] font-extrabold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-7xl">
            Get Your{" "}
            <span
              key={wordIndex}
              className="font-display bg-gradient-to-r from-[#CAE3FF] to-[#7C36D8] bg-clip-text text-transparent inline-block animate-fade-up"
            >
              "{heroWords[wordIndex]}"
            </span> of
            <br className="hidden sm:block" /> Subscriptions.
          </h1>
         <p className="mt-6 max-w-xl text-sm text-[#FFFFFF] tracking-tighter font-light sm:text-base">
  Access premium subscriptions for less through secure, verified shared plans.
  <span className="block">
    Save up to{" "}
    <span className="font-semibold text-white tracking-tighter">
      70% every month.
    </span>
  </span>
</p>
          <div className="mt-9">
            <a href="#waitlist">
              <Button variant="gradient">
                Join the Waitlist <span aria-hidden className="text-xl leading-none">→</span>
              </Button>
            </a>
             <a
            href="#why-clyse"
            className="group mt-7 flex flex-col items-center gap-1"
          >
            <span className="text-xs uppercase tracking-[0.2em] text-neutral-500 transition-colors duration-300 group-hover:text-neutral-300">
              Learn more
            </span>
            <svg
              className="h-5 w-5 text-orange-500 transition-transform duration-300 animate-bounce-down group-hover:text-orange-400"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 5v14" />
              <path d="m19 12-7 7-7-7" />
            </svg>
          </a>
       
          </div>
        </div>
        
        {/* Dashboard preview card */}
        <div className="relative mx-auto mt-20 max-w-5xl reveal">
          {/* Floating pills directly on the border lines */}
          {floatingPills.map((p, i) => (
            <div
              key={p.label}
              className={`float-pill absolute z-20 rounded-full border border-white/10 bg-neutral-900 px-4 py-1.5 text-xs font-semibold text-white shadow-xl ${p.className}`}
              style={{ animation: `float-y ${4 + i * 0.6}s ease-in-out infinite`, animationDelay: `${i * 0.3}s` }}
            >
              {p.label}
            </div>
          ))}
          <div className="relative rounded-3xl border border-white/20 bg-gradient-to-br from-neutral-900/90 to-neutral-950/90 p-6 shadow-2xl shadow-violet-900/20 backdrop-blur sm:p-10">
            {/* Header row */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-wrap items-baseline gap-x-8 gap-y-3">
                <div>
                  <p className="text-xs text-white-500">Total monthly savings</p>
                  <p className="mt-1 text-2xl font-bold text-white sm:text-3xl">₦9,317</p>
                </div>
                <div>
                  <p className="text-xs text-[#81FF4A]">Total monthly spend</p>
                  <p className="mt-1 text-2xl font-bold text-[#81FF4A] sm:text-3xl">₦1,482</p>
                </div>
              </div>
              <Badge variant="tealStrong" className="self-start sm:self-auto">
                85% saved
              </Badge>
            </div>
            Subscription cards
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {subs.map((s) => (
                <SubscriptionCard key={s.name} {...s} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function SubscriptionCard({ name, newPrice, oldPrice, save, progress }: SubRow) {
  return (
    <div className="hover-lift group rounded-2xl border border-white/10 bg-neutral-950/80 p-4 sm:p-5">
      <p className="text-center text-sm font-semibold text-white sm:text-base">
        {name}
      </p>
      <div className="mt-4 flex items-end justify-between">
        <div className="flex items-baseline gap-2">
          <span className="text-xl font-extrabold text-white sm:text-2xl">{newPrice}</span>
          <span className="text-xs text-neutral-500 line-through sm:text-sm">{oldPrice}</span>
        </div>
        <span className="text-xs text-neutral-300 sm:text-sm">{save}</span>
      </div>
      <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-white">
        <div
          className="rainbow-bar h-full rounded-full transition-all duration-1000 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}
