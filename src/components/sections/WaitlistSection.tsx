import { useState, useEffect } from "react";
import type { FormEvent } from "react";
const steps = ["Email", "Phone", "Verify"];
export function WaitlistSection() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const ref = params.get("ref") || params.get("r");
    if (ref) {
      sessionStorage.setItem("clyse_referred_by", ref);
    }
  }, []);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes("@")) {
      setStatus("error");
      setMessage("Please enter a valid email address.");
      return;
    }

    setStatus("submitting");
    setMessage("");

    const referredBy = sessionStorage.getItem("clyse_referred_by") || undefined;

    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, referredBy }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Something went wrong. Please try again.");
      }

      setStatus("success");
      setMessage(data.message || "Welcome! Check your email for your access details.");
      setEmail("");
      
      if (data.user) {
        localStorage.setItem("clyse_email", data.user.email);
        localStorage.setItem("clyse_ref_code", data.user.referralCode);
        window.dispatchEvent(new Event("clyse_signup"));
      }
    } catch (err: unknown) {
      const error = err as Error;
      setStatus("error");
      setMessage(error.message || "An unexpected error occurred. Please try again.");
    }
  };

  return (
    <section
      id="waitlist"
      className="relative overflow-hidden border-t border-white/5 bg-[#0a0a0a] py-20 sm:py-28"
    >
      <div className="relative mx-auto max-w-3xl px-5 text-center sm:px-8">
        <h2 className="text-3xl font-extrabold leading-tight text-white sm:text-5xl reveal">
          Start saving on{" "}
            <span className="font-display bg-gradient-to-r from-[#CAE3FF] to-[#7C36D8] bg-clip-text text-transparent">subscriptions</span> 
        </h2>
        <p className="mt-5 text-sm text-neutral-400 sm:text-base reveal">
          Join the waitlist now to get early access to Clyse
        </p>
        {/* Stepped pill input */}
        <div className="mx-auto mt-8 max-w-lg reveal">
          <div className="rounded-3xl sm:rounded-full border border-white/10 bg-neutral-900/80 p-2 shadow-2xl shadow-violet-900/10 backdrop-blur">
            {/* Steps row */}
            <div className="flex items-center justify-center gap-2 px-2 pt-1.5 pb-2 text-[10px] font-semibold uppercase tracking-[0.2em]">
              {steps.map((s, i) => (
                <div key={s} className="flex items-center gap-2">
                  <span
                    className={`transition-colors duration-300 bg-gradient-to-r from-[#C7DDFE] to-[#8140DA] bg-clip-text text-transparent`}
                  >
                    {s}
                  </span>
                  {i < steps.length - 1 && (
                    <span className="flex items-center gap-1">
                      {[0, 1, 2].map((d) => (
                        <span
                          key={d}
                          className="h-1 w-1 rounded-full bg-violet-500/60"
                          style={{ animationDelay: `${d * 0.15}s` }}
                        />
                      ))}
                    </span>
                  )}
                </div>
              ))}
            </div>
            {/* Input row */}
            <form onSubmit={handleSubmit} noValidate className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 rounded-2xl sm:rounded-full bg-black/40 p-1.5">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@gmail.com"
                disabled={status === "submitting"}
                className="flex-1 bg-transparent px-4 py-2.5 text-sm text-white placeholder-neutral-500 outline-none disabled:opacity-50"
              />
              <button
                type="submit"
                disabled={status === "submitting"}
                className="rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-black transition-all duration-300 hover:scale-[1.03] hover:bg-neutral-100 active:scale-100 disabled:opacity-50 disabled:hover:scale-100 disabled:bg-neutral-300"
              >
                {status === "submitting" ? "Joining..." : "Join Waitlist"}
              </button>
            </form>
          </div>

          {/* Feedback Messages */}
          {status === "success" && (
            <p className="mt-3 text-sm font-medium text-emerald-400 animate-fade-up">
              {message}
            </p>
          )}
          {status === "error" && (
            <p className="mt-3 text-sm font-medium text-red-400 animate-fade-up">
              {message}
            </p>
          )}

          {/* Fine print */}
          <p className="mt-4 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs text-neutral-400">
            <span className="font-semibold text-white">Free</span>
            <span className="text-neutral-600">•</span>
            <span className="font-semibold text-white">No debit card</span>
            <span className="text-neutral-600">•</span>
            <span className="font-semibold text-white">
              Only the first 10,000 get early access
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}