"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight, Quote, UserRound } from "lucide-react";
import { TESTIMONIALS } from "@/data/homepage";

export function TestimonialsSection() {
  const [index, setIndex] = useState(0);
  const current = TESTIMONIALS[index];
  const total = TESTIMONIALS.length;

  const handlePrev = () => {
    setIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setIndex((prev) => (prev + 1) % total);
  };

  const formatCounter = (n: number) => String(n).padStart(2, "0");

  return (
    <section className="section section-alt">
      <div className="site-container quote-grid">
        <div>
          <p className="eyebrow">FOUNDER VOICES</p>
          <h2 className="section-heading">
            Partnership,
            <br />
            in their words.
          </h2>

          <div className="quote-controls">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous testimonial"
              className="inline-flex items-center justify-center h-9 w-9 rounded-md border border-input bg-background shadow-sm hover:bg-accent transition-colors cursor-pointer"
            >
              <ArrowLeft className="size-4" aria-hidden="true" />
            </button>

            <span className="quote-counter">
              {formatCounter(index + 1)} / {formatCounter(total)}
            </span>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next testimonial"
              className="inline-flex items-center justify-center h-9 w-9 rounded-md border border-input bg-background shadow-sm hover:bg-accent transition-colors cursor-pointer"
            >
              <ArrowRight className="size-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="quote-content" aria-live="polite">
          <Quote className="size-8 text-gold" aria-hidden="true" />
          <blockquote>{current.quote}</blockquote>

          <div className="quote-author">
            <div className="quote-avatar">
              <UserRound className="size-5" aria-hidden="true" />
            </div>
            <div>
              <p>{current.author}</p>
              <small>{current.role}</small>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
