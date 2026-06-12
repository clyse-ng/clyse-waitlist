import { useCountUp } from "../../hooks/useReveal";
import { useState, useEffect } from "react";

const LAUNCH_DATE = new Date("2026-07-06T00:00:00Z");

function useCountdown(target: Date) {
  const calc = () => {
    const diff = target.getTime() - Date.now();

    if (diff <= 0) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    }

    return {
      days: Math.floor(diff / (1000 * 60 * 60 * 24)),
      hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((diff / (1000 * 60)) % 60),
      seconds: Math.floor((diff / 1000) % 60),
    };
  };

  const [time, setTime] = useState(calc);

  useEffect(() => {
    const id = setInterval(() => setTime(calc()), 1000);
    return () => clearInterval(id);
  }, []);

  return time;
}

function Digit({ value, label }: { value: number; label: string }) {
  const str = String(value).padStart(2, "0");

  return (
    <div className="flex flex-col items-center gap-1">
      <div className="flex gap-1">
        {str.split("").map((d, i) => (
          <div
            key={i}
            className="
              w-7 h-10
              sm:w-14 sm:h-18
              md:w-24 md:h-28
              bg-white/5
              border border-white/10
              rounded-2xl
              flex items-center justify-center
              backdrop-blur-sm
            "
          >
            <span className="text-sm sm:text-3xl md:text-6xl font-bold text-white tabular-nums tracking-tight">
              {d}
            </span>
          </div>
        ))}
      </div>

      <span className="text-[10px] sm:text-xs md:text-sm font-semibold tracking-[0.2em] uppercase text-white/40">
        {label}
      </span>
    </div>
  );
}

export default function Countdown() {
  const { days, hours, minutes, seconds } = useCountdown(LAUNCH_DATE);

  return (
    <div className="text-center">
      <p className="text-[10px] sm:text-xs font-semibold tracking-[0.3em] uppercase text-white/40 mb-8 sm:mb-10">
        Launch Countdown
      </p>

      <div className="flex items-start justify-center gap-1 sm:gap-2 md:gap-6">
        <Digit value={days} label="Days" />

        <span className="text-sm sm:text-3xl md:text-6xl font-bold text-white/20 mt-1 sm:mt-2 md:mt-4">
          :
        </span>

        <Digit value={hours} label="Hours" />

        <span className="text-sm sm:text-3xl md:text-6xl font-bold text-white/20 mt-1 sm:mt-2 md:mt-4">
          :
        </span>

        <Digit value={minutes} label="Minutes" />

        <span className="text-sm sm:text-3xl md:text-6xl font-bold text-white/20 mt-1 sm:mt-2 md:mt-4">
          :
        </span>

        <Digit value={seconds} label="Seconds" />
      </div>
    </div>
  );
}
/* ---------------- Section ---------------- */
export function LiveWaitlistSection() {
  const [count, setCount] = useState(3498);
  const counterRef = useCountUp(count, 1800);
  const { days, hours, minutes, seconds } = useCountdown(LAUNCH_DATE);

  useEffect(() => {
    fetch("/api/waitlist?countOnly=true")
      .then((res) => res.json())
      .then((data) => {
        if (data.success && typeof data.total === "number") {
          setCount(data.total);
        }
      })
      .catch((err) => console.error("Error fetching waitlist count:", err));
  }, []);

  return (
    <section className="relative overflow-hidden border-t border-b border-white bg-[#0a0a0a] py-20 sm:py-28">
      <div className="purple-glow absolute inset-x-0 bottom-0 h-1/2" />

      <div className="relative mx-auto max-w-3xl px-5 sm:px-8">

        {/* ---------------- WAITLIST CARD ---------------- */}
        <div className="hover-lift reveal rounded-3xl border border-white/10 bg-gradient-to-br from-neutral-900/80 to-neutral-950/80 p-8 text-center shadow-2xl shadow-violet-900/20 backdrop-blur sm:p-12">
          <p className="text-[10px] uppercase tracking-[0.3em] text-neutral-400">
            Live Waitlist
          </p>

          <p className="mt-6 text-6xl font-extrabold tracking-tight text-white sm:text-8xl">
            <span ref={counterRef}>0</span>
          </p>

          <p className="mt-6 text-sm text-neutral-400">
            People have already joined the waitlist
          </p>
        </div>

        {/* ---------------- SPACER ---------------- */}
        <div className="w-px h-16 bg-white/10 mx-auto" />

        {/* ---------------- COUNTDOWN ---------------- */}
        <div className="text-center">
          <p className="text-xs font-semibold tracking-[0.3em] uppercase text-white/40 mb-10">
            Launch Countdown
          </p>

          <div className="flex items-start justify-center gap-4 md:gap-6">
            <Digit value={days} label="Days" />
            <span className="text-4xl md:text-6xl font-bold text-white/20 mt-4">:</span>
            <Digit value={hours} label="Hours" />
            <span className="text-4xl md:text-6xl font-bold text-white/20 mt-4">:</span>
            <Digit value={minutes} label="Minutes" />
            <span className="text-4xl md:text-6xl font-bold text-white/20 mt-4">:</span>
            <Digit value={seconds} label="Seconds" />
          </div>
        </div>

      </div>
    </section>
  );
}