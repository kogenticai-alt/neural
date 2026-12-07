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

        <div>
          <Image
            src="/images/neural-founders.webp"
            alt="Illustrative photograph of diverse founders collaborating in a bright office"
            width={1448}
            height={1086}
            className="why-photo"
          />
        </div>
      </div>
    </section>
  );
}
