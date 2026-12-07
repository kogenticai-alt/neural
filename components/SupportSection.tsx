import { BriefcaseBusiness, Network, UsersRound } from "lucide-react";
import { SUPPORT_ITEMS, type SupportItem } from "@/data/homepage";

function SupportIcon({ icon }: { icon: SupportItem["icon"] }) {
  switch (icon) {
    case "briefcase":
      return <BriefcaseBusiness className="size-[22px] text-gold" aria-hidden="true" />;
    case "users":
      return <UsersRound className="size-[22px] text-gold" aria-hidden="true" />;
    case "network":
      return <Network className="size-[22px] text-gold" aria-hidden="true" />;
  }
}

export function SupportSection() {
  return (
    <section className="section support-section">
      <div className="site-container">
        <p className="eyebrow">CAPITAL IS JUST THE BEGINNING</p>
        <h2 className="section-heading">More than a check.</h2>
        <p className="section-copy section-lead">
          Stop doing payroll at midnight. We run the back office so you can run
          the business.
        </p>

        <div className="support-grid">
          {SUPPORT_ITEMS.map((item) => (
            <article key={item.id} className="support-item">
              <SupportIcon icon={item.icon} />
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
