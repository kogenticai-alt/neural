import Image from "next/image";
import { ShieldCheck } from "lucide-react";
import { LinkedinIcon } from "@/components/SocialIcons";
import { TEAM_MEMBERS } from "@/data/homepage";

export function TeamSection() {
  return (
    <section id="team" className="section">
      <div className="site-container">
        <p className="eyebrow">YOUR PARTNERS IN GROWTH</p>
        <h2 className="section-heading">The people behind the capital.</h2>
        <p className="section-copy section-lead">
          50+ years of combined tech experience. One shared belief in overlooked
          potential.
        </p>

        <div className="team-grid">
          {TEAM_MEMBERS.map((member) => (
            <article key={member.id} className="team-card">
              <div className="team-portrait">
                <Image
                  src={member.photo}
                  alt={`${member.name} — ${member.title.replace(/^\[|\]$/g, "")}`}
                  width={330}
                  height={450}
                  unoptimized={member.photo.endsWith(".svg")}
                  className="team-photo"
                />
              </div>

              <div className="team-info">
                <h3>{member.name}</h3>
                <p className="team-title">{member.title}</p>
                <p className="team-bio">{member.bio}</p>
                <p className="credibility">
                  <ShieldCheck
                    className="size-3.5 text-teal shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{member.credibility}</span>
                </p>
                <a
                  href={member.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${member.name} on LinkedIn`}
                  className="social-link"
                >
                  <LinkedinIcon className="size-4" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
