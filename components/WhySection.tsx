import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

export function WhySection() {
  return (
    <section id="why" className="section">
      <div className="site-container why-grid">
        <div className="why-copy">
          <p className="eyebrow">WHY WE EXIST</p>
          <h2 className="section-heading">
            Diversity is a growth
            <br />
            strategy, not a slogan.
          </h2>
          <p className="section-copy">
            Talented founders from disadvantaged communities too often lack access
            to capital, networks, and the support to grow.
          </p>
          <p className="section-copy">
            We close that gap with patient capital and hands-on operators who
            work alongside you.
          </p>
          <p className="section-copy">
            The result: stronger businesses that scale faster and create
            meaningful impact.
          </p>
          <a href="#approach" className="text-link">
            <span>A different kind of investment partner</span>
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </a>
        </div>

        <div className="why-media">
          <div className="why-frame-accent" aria-hidden="true" />
          <div className="why-frame-dots" aria-hidden="true" />

          <div className="why-frame">
            <div className="why-photo-stage">
              <Image
                src="/images/neural-founders.webp"
                alt="Diverse founders collaborating in a bright Northern Virginia office"
                width={1448}
                height={1086}
                className="why-photo"
              />
              <div className="why-photo-scrim" aria-hidden="true" />

              <div className="why-badge">
                <span className="why-badge-dot" aria-hidden="true" />
                <span>Virginia · Operator-Led Capital</span>
              </div>
            </div>

            <div className="why-float-card">
              <div className="why-metric">
                <strong>$5–10M</strong>
                <span>Target revenue</span>
              </div>
              <div className="why-metric">
                <strong>Hands-on</strong>
                <span>Operator support</span>
              </div>
              <div className="why-metric">
                <strong>Long-term</strong>
                <span>Patient capital</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
