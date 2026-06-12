import { useState, useEffect } from "react";
import { Badge } from "../ui/Badge";

export function ReferralSection() {
  const [copied, setCopied] = useState(false);
  const [emailInput, setEmailInput] = useState("");
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [refCode, setRefCode] = useState<string | null>(null);
  const [referredCount, setReferredCount] = useState<number>(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Load initial state from localStorage
  useEffect(() => {
    const email = localStorage.getItem("clyse_email");
    const code = localStorage.getItem("clyse_ref_code");
    if (email) setUserEmail(email);
    if (code) setRefCode(code);

    const handleSignup = () => {
      const updatedEmail = localStorage.getItem("clyse_email");
      const updatedCode = localStorage.getItem("clyse_ref_code");
      if (updatedEmail) setUserEmail(updatedEmail);
      if (updatedCode) setRefCode(updatedCode);
    };

    window.addEventListener("clyse_signup", handleSignup);
    return () => window.removeEventListener("clyse_signup", handleSignup);
  }, []);

  // Fetch stats when userEmail changes
  useEffect(() => {
    if (!userEmail) return;

    const fetchStats = async () => {
      try {
        const res = await fetch(`/api/waitlist?email=${encodeURIComponent(userEmail)}`);
        const data = await res.json();
        if (res.ok && data.user) {
          setReferredCount(data.user.referredCount || 0);
          if (data.user.referralCode) {
            setRefCode(data.user.referralCode);
            localStorage.setItem("clyse_ref_code", data.user.referralCode);
          }
        }
      } catch (err) {
        console.error("Error fetching referral stats:", err);
      }
    };

    fetchStats();
    // Refresh stats every 30 seconds if page stays open
    const interval = setInterval(fetchStats, 30000);
    return () => clearInterval(interval);
  }, [userEmail]);

  const handleCheckStats = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailInput || !emailInput.includes("@")) {
      setError("Please enter a valid email address.");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const res = await fetch(`/api/waitlist?email=${encodeURIComponent(emailInput.trim())}`);
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "User not found on the waitlist.");
      }

      if (data.user) {
        setUserEmail(data.user.email);
        setRefCode(data.user.referralCode);
        setReferredCount(data.user.referredCount || 0);
        localStorage.setItem("clyse_email", data.user.email);
        localStorage.setItem("clyse_ref_code", data.user.referralCode);
        setEmailInput("");
      }
    } catch (err: unknown) {
      const error = err as Error;
      setError(error.message || "Could not find registration. Please join the waitlist first.");
    } finally {
      setLoading(false);
    }
  };

  const referralLink = refCode
    ? `${window.location.origin}/?ref=${refCode}`
    : "";

  const copy = async () => {
    if (!referralLink) return;
    try {
      await navigator.clipboard.writeText(referralLink);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* noop */
    }
  };

  const progressPercentage = Math.min((referredCount / 10) * 100, 100);

  return (
    <section 
      className="bg-cover bg-center bg-no-repeat relative overflow-hidden border-t border-white/5 py-20 sm:py-28" 
      style={{ backgroundImage: "url('/invitesection-bg.png')" }}
    >
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <p className="text-xs uppercase tracking-[0.25em] text-neutral-400 reveal">
          Referral rewards
        </p>
        <h2 className="mt-4 max-w-3xl text-3xl font-extrabold leading-tight text-white sm:text-5xl reveal">
          Invite friends.{" "}
          <span className="font-display bg-gradient-to-r from-[#CAE3FF] to-[#7C36D8] bg-clip-text text-transparent">
            Unlock rewards.
          </span> 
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
                    <p className="text-xs text-neutral-500">
                      {referredCount} / 10 friends joined
                    </p>
                  </div>
                </div>
                <span className="text-sm font-semibold text-neutral-300">
                  {Math.round(progressPercentage)}%
                </span>
              </div>
              <div className="mt-4 flex items-center gap-3">
                <span className="text-[10px] uppercase tracking-wider text-neutral-500">Progress</span>
                <div className="h-2 flex-1 overflow-hidden rounded-full bg-neutral-800">
                  <div 
                    className="h-full bg-gradient-to-r from-teal-400 to-emerald-500 rounded-full transition-all duration-1000" 
                    style={{ width: `${progressPercentage}%` }}
                  />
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
                {refCode ? (
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-emerald-400">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#00ac7b] animate-pulse" />
                    Active
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-red-400">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#FF0000] animate-pulse" />
                    Inactive
                  </span>
                )}
              </div>

              {!refCode ? (
                <div className="mt-4">
                  <p className="text-sm font-semibold text-white mb-3">
                    Check your referral link & stats:
                  </p>
                  <form onSubmit={handleCheckStats} noValidate className="flex gap-2">
                    <input
                      type="email"
                      placeholder="Enter registered email"
                      value={emailInput}
                      onChange={(e) => setEmailInput(e.target.value)}
                      disabled={loading}
                      className="flex-1 bg-black/40 border border-white/10 rounded-lg px-3 py-1.5 text-xs text-white placeholder-neutral-500 outline-none"
                    />
                    <button
                      type="submit"
                      disabled={loading}
                      className="rounded-lg bg-white px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-black transition-all duration-300 hover:bg-neutral-200 disabled:opacity-50"
                    >
                      {loading ? "Checking..." : "Check"}
                    </button>
                  </form>
                  {error && <p className="mt-2 text-xs text-red-400">{error}</p>}
                  <p className="mt-3 text-[11px] text-neutral-500">
                    Don't have a link? Join the waitlist at the bottom to get one!
                  </p>
                </div>
              ) : (
                <div className="mt-4">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-base font-bold text-white">Your waitlist link is ready!</p>
                      <p className="text-xs text-neutral-400 mt-1">Referred: {referredCount} friends</p>
                    </div>
                    <button 
                      onClick={() => {
                        localStorage.removeItem("clyse_email");
                        localStorage.removeItem("clyse_ref_code");
                        setUserEmail(null);
                        setRefCode(null);
                        setReferredCount(0);
                      }}
                      className="rounded-md border border-white/10 bg-neutral-900 px-2.5 py-1 text-[9px] uppercase tracking-wider text-neutral-400 hover:text-white transition-colors"
                    >
                      Logout
                    </button>
                  </div>
                  <div className="mt-4 flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-black/40 px-4 py-3">
                    <code className="truncate text-xs text-neutral-300 select-all">{referralLink}</code>
                    <button
                      onClick={copy}
                      className="shrink-0 rounded-md bg-neutral-800 px-3 py-1.5 text-[10px] uppercase tracking-wider text-neutral-300 transition-all duration-300 hover:bg-white hover:text-black"
                    >
                      {copied ? "Copied!" : "Copy"}
                    </button>
                  </div>
                </div>
              )}
            </div>
            
            <Badge variant="yellow" className="reveal">
              <span className="h-1.5 w-1.5 rounded-full bg-[#605A00] animate-pulse" />
              Only available to the first 10,000 users
            </Badge>
          </div>
        </div>
      </div>
    </section>
  );
}