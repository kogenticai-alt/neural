"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, X } from "lucide-react";
import {
  PORTFOLIO_COMPANIES,
  type PortfolioCompany,
} from "@/data/homepage";

export function PortfolioSection() {
  const [activeCompany, setActiveCompany] = useState<PortfolioCompany | null>(
    null
  );

  useEffect(() => {
    if (!activeCompany) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveCompany(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeCompany]);

  return (
    <section id="portfolio" className="section section-alt">
      <div className="site-container">
        <div className="portfolio-head">
          <div>
            <p className="eyebrow">OUR PORTFOLIO</p>
            <h2 className="section-heading">Companies we’ve backed.</h2>
          </div>
          <p className="section-copy">
            Different businesses. A shared ambition.
          </p>
        </div>

        <div className="portfolio-grid">
          {PORTFOLIO_COMPANIES.map((company) => (
            <article key={company.id} className="portfolio-card">
              <div className="portfolio-logo-wrap">
                <div
                  className={`company-logo${
                    company.logoColor === "teal" ? " sale" : ""
                  }`}
                >
                  <span className="text-gold">{company.logoFirstChar}</span>
                  {company.logoRest}
                  <small>[Logo placeholder]</small>
                </div>
              </div>

              <div className="portfolio-body">
                <span className="sector-tag">{company.sector}</span>
                <h3>{company.name}</h3>
                <p>{company.description}</p>
                <div className="result-metric">{company.metric}</div>
                <button
                  type="button"
                  onClick={() => setActiveCompany(company)}
                  className="inline-flex items-center gap-1.5 text-primary underline-offset-4 hover:underline mt-4 h-auto p-0 text-sm font-medium bg-transparent border-0 cursor-pointer w-fit"
                >
                  <span>Read case study</span>
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {activeCompany && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          onClick={() => setActiveCompany(null)}
        >
          <div
            className="relative w-full max-w-lg max-h-[85vh] overflow-y-auto bg-background border border-border p-6 rounded-lg shadow-lg"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveCompany(null)}
              aria-label="Close"
              autoFocus
              className="absolute right-4 top-4 rounded-sm opacity-70 hover:opacity-100 transition-opacity p-1 text-foreground cursor-pointer"
            >
              <X className="size-4" aria-hidden="true" />
            </button>

            <h3
              id="case-study-title"
              className="text-xl font-semibold text-foreground pr-8"
            >
              {activeCompany.name} · Case study
            </h3>
            <p className="text-sm text-teal mt-1">
              {activeCompany.modalSector}
            </p>

            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              {activeCompany.caseStudySummary}
            </p>

            <div className="mt-5 pt-4 border-t border-border">
              <p className="text-base font-semibold text-foreground">
                {activeCompany.metric}
              </p>
              <p className="mt-2 text-[13px] text-muted-foreground">
                {activeCompany.caseStudyNote}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
