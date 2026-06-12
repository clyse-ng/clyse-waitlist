import { Navbar } from "./components/layout/Navbar";
import { Footer } from "./components/layout/Footer";
import { HeroSection } from "./components/sections/HeroSection";
import { WhyClyseSection } from "./components/sections/WhyClyseSection";
import { HowItWorksSection } from "./components/sections/HowItWorksSection";
import { SavingsSection } from "./components/sections/SavingsSection";
import { ReferralSection } from "./components/sections/ReferralSection";
import { WaitlistSection } from "./components/sections/WaitlistSection";
import { LiveWaitlistSection } from "./components/sections/LiveWaitlistSection";
import { useRevealOnScroll } from "./hooks/useReveal";
export default function App() {
  useRevealOnScroll();
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      <Navbar />
      <main>
        <HeroSection />
        <WhyClyseSection />
        <HowItWorksSection />
        <SavingsSection />
        <ReferralSection />
        <WaitlistSection />
        <LiveWaitlistSection />
      </main>
      <Footer />
    </div>
  );
}