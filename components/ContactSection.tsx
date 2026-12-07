"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { ArrowUpRight, MapPin, Upload } from "lucide-react";
import { INDUSTRY_OPTIONS, STAGE_OPTIONS } from "@/data/homepage";

export function ContactSection() {
  const [industry, setIndustry] = useState("");
  const [stage, setStage] = useState("");
  const [deckFile, setDeckFile] = useState<File | null>(null);
  const [deckError, setDeckError] = useState<string | null>(null);
  const [note, setNote] = useState(
    "[Submission service not connected. Pitches are not sent or stored yet.]"
  );

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] ?? null;
    setDeckFile(file);
    if (file) {
      setDeckError(null);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!deckFile) {
      setDeckError("Please attach your pitch deck.");
      return;
    }
    setDeckError(null);
    setNote(
      "[Submission service not connected. Your pitch was validated locally, but pitches are not sent or stored yet.]"
    );
  };

  return (
    <section id="contact" className="section contact-section">
      <div className="site-container contact-grid">
        <div>
          <p className="eyebrow">LET’S BUILD TOGETHER</p>
          <h2 className="section-heading">
            Building something
            <br />
            that matters?
            <br />
            <span className="text-gold">Let’s talk.</span>
          </h2>
          <p className="section-copy section-lead">
            You bring the vision. We bring capital, experience, and a team in
            your corner.
          </p>
          <p className="contact-location">
            <MapPin className="size-3.5 text-gold shrink-0" aria-hidden="true" />
            <span>Rooted in Virginia. Focused on your future.</span>
          </p>
        </div>

        <form className="pitch-form" onSubmit={handleSubmit}>
          <div className="form-field">
            <label htmlFor="fullName">Full name *</label>
            <input
              id="fullName"
              name="fullName"
              type="text"
              placeholder="Your full name"
              required
            />
          </div>

          <div className="form-field">
            <label htmlFor="email">Email *</label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="you@company.com"
              required
            />
          </div>

          <div className="form-field">
            <label htmlFor="company">Company *</label>
            <input
              id="company"
              name="company"
              type="text"
              placeholder="Your company name"
              required
            />
          </div>

          <div className="form-field">
            <label htmlFor="industry">Industry *</label>
            <select
              id="industry"
              name="industry"
              required
              value={industry}
              onChange={(event) => setIndustry(event.target.value)}
            >
              <option value="" disabled>
                Select an industry
              </option>
              {INDUSTRY_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>

          <div className="form-field col-span-full">
            <label htmlFor="stage">Stage *</label>
            <select
              id="stage"
              name="stage"
              required
              value={stage}
              onChange={(event) => setStage(event.target.value)}
            >
              <option value="" disabled>
                Select your business stage
              </option>
              {STAGE_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>

          <div className="form-field col-span-full">
            <label htmlFor="pitch">Your pitch in one line *</label>
            <textarea
              id="pitch"
              name="pitch"
              placeholder="What are you building, and for whom?"
              required
            />
          </div>

          <div className="form-field col-span-full">
            <label htmlFor="deck">Pitch deck *</label>
            <label htmlFor="deck" className="upload-zone">
              <Upload className="size-4 text-gold shrink-0" aria-hidden="true" />
              <span>
                {deckFile
                  ? deckFile.name
                  : "Choose your deck · PDF, PPT, or PPTX"}
              </span>
              <input
                id="deck"
                name="deck"
                type="file"
                accept=".pdf,.ppt,.pptx"
                className="sr-only"
                onChange={handleFileChange}
              />
            </label>
          </div>

          {deckError && (
            <p className="form-error col-span-full" role="alert">
              {deckError}
            </p>
          )}

          <div className="col-span-full">
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium bg-gold text-gold-foreground hover:bg-gold/90 shadow-sm h-10 rounded-md px-8 transition-colors cursor-pointer"
            >
              Submit your pitch
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </button>
          </div>

          <p id="form-note" className="col-span-full form-note">
            {note}
          </p>
        </form>
      </div>
    </section>
  );
}
