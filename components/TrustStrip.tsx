import { TRUST_STATS } from "@/data/homepage";

export function TrustStrip() {
  return (
    <section className="trust-strip" aria-label="Key metrics">
      <div className="site-container stats-grid">
        {TRUST_STATS.map((stat) => (
          <div key={stat.label} className="stat">
            <p className="stat-value">{stat.value}</p>
            <p className="stat-label">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
