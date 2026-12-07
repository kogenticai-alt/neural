import { Mail, MapPin, X } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import {
  FacebookIcon,
  InstagramIcon,
  LinkedinIcon,
} from "@/components/SocialIcons";

const FOOTER_LINKS = [
  { label: "Approach", href: "#approach" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Team", href: "#team" },
  { label: "FAQ", href: "#faq" },
  { label: "Pitch Us", href: "#contact" },
];

export function SiteFooter() {
  return (
    <footer className="footer">
      <div className="site-container">
        <div className="footer-top">
          <div>
            <BrandLogo />
            <p className="footer-tagline">
              Backing potential. Building possibilities.
            </p>
          </div>

          <nav className="footer-links" aria-label="Footer navigation">
            {FOOTER_LINKS.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
          </nav>

          <div className="footer-socials">
            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="social-link"
            >
              <LinkedinIcon className="size-4" />
            </a>
            <a
              href="https://x.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="X"
              className="social-link"
            >
              <X className="size-4" aria-hidden="true" />
            </a>
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="social-link"
            >
              <InstagramIcon className="size-4" />
            </a>
            <a
              href="https://www.facebook.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="social-link"
            >
              <FacebookIcon className="size-4" />
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 Neural Investments. All rights reserved.</p>

          <div className="footer-contact">
            <span>
              <MapPin className="size-3.5 shrink-0" aria-hidden="true" />
              Virginia, USA
            </span>
            <a
              href="mailto:contact@neuralinvestment.com"
              className="inline-flex items-center gap-1.5 hover:text-on-dark transition-colors"
            >
              <Mail className="size-3.5 shrink-0" aria-hidden="true" />
              contact@neuralinvestment.com
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
