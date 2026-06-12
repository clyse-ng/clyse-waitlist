import { useState } from "react";
import { Badge } from "../ui/Badge";
export function ReferralSection() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText("clyse.app/r/gadus04");
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* noop */
    }
  };
  return (
    <section className="bg-cover bg-center bg-no-repeat relative overflow-hidden border-t border-white/5 py-20 sm:py-28" style={{backgroundImage:"url('/invitesection-bg.png')"}}>
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <p className="text-xs uppercase tracking-[0.25em] text-neutral-400 reveal">
          Referral rewards
        </p>
        <h2 className="mt-4 max-w-3xl text-3xl font-extrabold leading-tight text-white sm:text-5xl reveal">
          Invite friends.{" "}
            <span className="font-display bg-gradient-to-r from-[#CAE3FF] to-[#7C36D8] bg-clip-text text-transparent">Unlock rewards.</span> 
        </h2>
        <p className="mt-5 max-w-2xl text-sm text-neutral-400 sm:text-base reveal">
          Invite 10 friends and get a free month of your favorite music platform. Tell your friends, share the love!
        </p>
        <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-2">
          {/* LEFT — progress + subs */}
          <div className="reveal space-y-4">
            {/* Progress card */}
            <div className="hover-lift rounded-2xl border border-white/10 bg-neutral-950/80 p-5">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-teal-400 to-emerald-600 text-sm font-bold text-white shadow-lg shadow-teal-900/40">
                    10
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">Invite 10 friends</p>
                    <p className="text-xs text-neutral-500">Get 1 month free subscription</p>
                  </div>
                </div>
                <span className="text-sm font-semibold text-neutral-300">0%</span>
              </div>
              <div className="mt-4 flex items-center gap-3">
                <span className="text-[10px] uppercase tracking-wider text-neutral-500">Progress</span>
                <div className="h-1 flex-1 overflow-hidden rounded-full bg-white">
                  <div className=" progress h-full w-[6%] rounded-full  transition-all duration-1000 " />
                </div>
              </div>
            </div>
            {/* Choose subscription card */}
            <div className="hover-lift rounded-2xl border border-white/10 bg-neutral-950/80 p-5">
              <p className="text-sm font-semibold text-white">Choose your preferred subscription</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {["Spotify Premium", "Apple Music", "YouTube Music"].map((s) => (
                  <button
                    key={s}
                    className="rounded-full border border-white/10 bg-transparent px-4 py-1.5 text-xs text-neutral-300 transition-all duration-300 hover:scale-105 hover:border-violet-400/50 hover:bg-violet-500/10 hover:text-white"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          </div>
          {/* RIGHT — referral link */}
          <div className="reveal space-y-4">
            <div className="hover-lift rounded-2xl border border-white/10 bg-neutral-950/80 p-5">
              <div className="flex items-center justify-between">
                <p className="text-[10px] uppercase tracking-[0.2em] text-neutral-500">
                  Your referral link
                </p>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-red-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#FF0000] animate-pulse-dot" />
                  Inactive
                </span>
              </div>
              <div className="mt-4 flex items-center justify-between gap-3">
                <p className="text-base font-bold text-white sm:text-lg">
                  Generate your referral link
                </p>
                <button className="rounded-md border border-white/10 bg-neutral-800 px-3 py-1.5 text-[10px] uppercase tracking-wider text-neutral-300 transition-all duration-300 hover:border-violet-400/50 hover:bg-neutral-700 hover:text-white">
                  Generate
                </button>
              </div>
              <div className="mt-4 flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-black/40 px-4 py-3">
                <code className="truncate text-sm text-neutral-300">clyse.app/r/gadus04</code>
                <button
                  onClick={copy}
                  className="shrink-0 rounded-md bg-neutral-800 px-3 py-1.5 text-[10px] uppercase tracking-wider text-neutral-300 transition-all duration-300 hover:bg-white hover:text-black"
                >
                  {copied ? "Copied!" : "Copy"}
                </button>
              </div>
            </div>
            <Badge variant="yellow" className="reveal">
              <span className="h-1.5 w-1.5 rounded-full bg-[#605A00] animate-pulse-dot" />
              Only available to the first 10,000 users
            </Badge>
          </div>
        </div>
      </div>
    </section>
  );
}