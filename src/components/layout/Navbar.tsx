import { useEffect, useState } from "react";
import { Button } from "../ui/Button";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const links = [
    { label: "How it works", href: "#how-it-works" },
    { label: "Why Clyse", href: "#why-clyse" },
    { label: "Savings", href: "#savings" },
  ];
  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "border-b border-white/5 bg-black/70 backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
     <nav className="mx-auto flex h-16 max-w-7xl items-center px-5 sm:px-8 relative">

  {/* LEFT: Hamburger (mobile only) */}
  <div className="md:hidden">
    <button
      aria-label="Toggle menu"
      onClick={() => setMobileOpen((v) => !v)}
      className="flex h-8 w-8 flex-col items-center justify-center gap-1.5"
    >
      <span className={`block h-px w-6 bg-white transition-all duration-300 ${mobileOpen ? "translate-y-[7px] rotate-45" : ""}`} />
      <span className={`block h-px w-6 bg-white transition-all duration-300 ${mobileOpen ? "opacity-0" : ""}`} />
      <span className={`block h-px w-6 bg-white transition-all duration-300 ${mobileOpen ? "-translate-y-[7px] -rotate-45" : ""}`} />
    </button>
  </div>

  {/* CENTER: Desktop links */}
  <div className="hidden md:flex items-center gap-4 absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
    {links.map((l) => (
      <a
        key={l.href}
        href={l.href}
        className="relative px-2 py-2 text-sm font-medium text-neutral-300 transition-colors duration-300 hover:text-white group"
      >
        <span className="relative">
          {l.label}
          <span className="absolute -bottom-1 left-0 h-px w-0 bg-gradient-to-r from-violet-400 to-pink-400 transition-all duration-300 group-hover:w-full" />
        </span>
      </a>
    ))}
  </div>

  {/* RIGHT: CTA ALWAYS visible */}
  <div className="ml-auto flex items-center">
    <a href="#waitlist">
      <Button
        variant="outline"
        className="bg-white !text-black hover:!bg-neutral-100"
      >
        Join Waitlist
        <span aria-hidden className="text-lg leading-none">→</span>
      </Button>
    </a>
  </div>

</nav>
      {/* Mobile menu */}
      <div
        className={`overflow-hidden border-t border-white/5 bg-black/90 backdrop-blur-xl transition-all duration-500 md:hidden ${
          mobileOpen ? "max-h-80" : "max-h-0"
        }`}
      >
        <div className="flex flex-col gap-1 px-5 py-4">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-3 text-sm font-medium text-neutral-300 transition-colors duration-300 hover:bg-white/5 hover:text-white"
            >
              {l.label}
            </a>
          ))}
    
        </div>
      </div>
    </header>
  );
}

