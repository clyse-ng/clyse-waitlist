export function Footer() {
  const links = ["Privacy", "Terms", "Contact"];
  return (
    <footer className="relative bg-cover bg-center bg-no-repeat" style={{
      backgroundImage:"url('/footer-bg.png')",
      maskImage:"linear-gradient(to bottom,transparent 0%,black 8%)",
      WebkitMaskImage:"linear-gradient(to bottom,transparent 0%,black 8%)",
    }}>
      <div className="relative z-10 mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
        
            <ul className="mt-6 space-y-2.5">
              {links.map((l) => (
                <li key={l}>
                  <a
                    href="#"
                    className="text-base font-medium text-white transition-colors duration-300 hover:text-violet-300"
                  >
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <p className="text-sm text-neutral-500">
            2026 Clyse. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}