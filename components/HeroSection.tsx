import { ArrowRight, ArrowUpRight, ShieldCheck } from "lucide-react";
import { NeuralSphereCanvas } from "@/components/NeuralSphereCanvas";

export function HeroSection() {
  return (
    <section id="home" className="hero">
      <NeuralSphereCanvas />
      <div className="hero-shade" aria-hidden="true" />

      <div className="site-container hero-content">
        <p className="eyebrow">DIFFERENT PERSPECTIVES. GREATER POSSIBILITIES.</p>

        <h1>
          Capital and operators
          <br />
          for founders the
          <br />
          market <span className="text-gold">overlooks.</span>
        </h1>

        <p className="hero-description">
          Neural Investments is a Virginia-based group backing $5–10M-revenue
          businesses from underrepresented communities with funding, 50+ years
          of tech experience, and back-office support.
        </p>

        <div className="hero-actions">
          <a
            href="#contact"
            className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium bg-gold text-gold-foreground hover:bg-gold/90 shadow-sm h-10 rounded-md px-8 transition-colors"
          >
            Pitch Us
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </a>

          <a
            href="#portfolio"
            className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium border border-on-dark/30 bg-transparent text-on-dark hover:bg-on-dark/10 h-10 rounded-md px-8 transition-colors"
          >
            See Our Portfolio
            <ArrowRight className="size-4" aria-hidden="true" />
          </a>
        </div>

        <div className="hero-bottom">
          <p className="hero-footnote">
            <ShieldCheck className="size-3.5 text-gold shrink-0" aria-hidden="true" />
            <span>Real partnership. Shared ambition. Lasting impact.</span>
          </p>

          <p className="hero-right-note" aria-hidden="true">
            CONNECTING CAPITAL TO POSSIBILITY
          </p>
        </div>
      </div>
    </section>
  );
}
