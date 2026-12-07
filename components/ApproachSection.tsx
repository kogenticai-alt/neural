import {
  ArrowUpRight,
  ChartNoAxesCombined,
  Handshake,
  ScanSearch,
} from "lucide-react";
import { APPROACH_CARDS, type ApproachItem } from "@/data/homepage";

function ApproachIcon({ icon }: { icon: ApproachItem["icon"] }) {
  switch (icon) {
    case "scan-search":
      return <ScanSearch className="size-5" aria-hidden="true" />;
    case "chart":
      return <ChartNoAxesCombined className="size-5" aria-hidden="true" />;
    case "handshake":
      return <Handshake className="size-5" aria-hidden="true" />;
  }
}

export function ApproachSection() {
  return (
    <section id="approach" className="section section-alt">
      <div className="site-container">
        <div className="approach-head">
          <div>
            <p className="eyebrow">HOW WE INVEST</p>
            <h2 className="section-heading">
              Our approach: Diligence,
              <br />
              Digital, Hands-on.
            </h2>
          </div>

          <p className="section-copy max-w-[340px]">
            Thoughtful capital. Practical expertise.
            <br />A shared commitment to your success.
          </p>
        </div>

        <div className="approach-grid">
          {APPROACH_CARDS.map((card) => (
            <article key={card.id} className="approach-card">
              <div className="approach-icon">
                <ApproachIcon icon={card.icon} />
              </div>
              <h3>{card.title}</h3>
              <p>{card.description}</p>
              <div className="card-outcome">
                <ArrowUpRight className="size-3.5 shrink-0" aria-hidden="true" />
                <span>{card.outcome}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
