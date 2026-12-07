"use client";

import { useState } from "react";
import { ArrowUpRight, Minus, Plus } from "lucide-react";
import { FAQ_ITEMS } from "@/data/homepage";

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="section">
      <div className="site-container faq-grid">
        <div>
          <p className="eyebrow">BEFORE WE MEET</p>
          <h2 className="section-heading">
            Questions founders
            <br />
            ask us.
          </h2>
          <p className="section-copy section-lead">
            A little clarity goes a long way.
          </p>
          <a href="#contact" className="text-link">
            <span>Have another question? Let’s talk</span>
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </a>
        </div>

        <div className="faq-list">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id} className="faq-item">
                <button
                  type="button"
                  className="faq-trigger"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${item.id}`}
                  onClick={() => toggleItem(item.id)}
                >
                  <span>{item.question}</span>
                  {isOpen ? (
                    <Minus className="size-4 shrink-0" aria-hidden="true" />
                  ) : (
                    <Plus className="size-4 shrink-0" aria-hidden="true" />
                  )}
                </button>

                {isOpen && (
                  <div id={`faq-panel-${item.id}`} className="faq-answer">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
