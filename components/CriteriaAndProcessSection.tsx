import { ArrowUpRight, Check, Clock3 } from "lucide-react";
import { CRITERIA_ITEMS, PROCESS_STEPS } from "@/data/homepage";

export function CriteriaAndProcessSection() {
  return (
    <>
      <section className="section">
        <div className="site-container criteria-grid">
          <div>
            <p className="eyebrow">WHO WE BACK</p>
            <h2 className="section-heading">Is this you?</h2>
            <p className="section-copy section-lead">
              You’ve built something real. Now you’re ready for what’s next. We
              partner with ambitious founders who see growth differently.
            </p>
            <a
              href="#contact"
              className="mt-7 inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium bg-primary text-primary-foreground shadow hover:bg-primary/90 h-10 rounded-md px-8 transition-colors"
            >
              Pitch Us
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          </div>

          <ul className="fit-list">
            {CRITERIA_ITEMS.map((item) => (
              <li key={item}>
                <Check
                  className="size-4 text-teal shrink-0 mt-1"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section steps-section">
        <div className="site-container">
          <p className="eyebrow">A CLEAR PATH FORWARD</p>
          <h2 className="section-heading">
            From pitch to partnership in 4 steps.
          </h2>

          <div className="steps-grid">
            {PROCESS_STEPS.map((step) => (
              <div key={step.number} className="timeline-step">
                <div className="step-number">{step.number}</div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            ))}
          </div>

          <p className="timeline-note">
            <Clock3 className="size-3.5 shrink-0" aria-hidden="true" />
            <span>
              Typical timeline: [X–X weeks], depending on the business.
            </span>
          </p>
        </div>
      </section>
    </>
  );
}
