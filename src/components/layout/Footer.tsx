import { CONTACT_LINKS } from "@/lib/constants";
import "@/components/contact/contact.css";

const mono = { fontFamily: "var(--font-mono)" };

export default function Footer() {
  return (
    <footer className="skills-band">
      <div
        className="mx-auto flex w-full max-w-6xl flex-col items-center gap-4 px-6 py-8 text-xs md:flex-row md:justify-between"
        style={{ ...mono, color: "var(--band-muted)" }}
      >
        <p>© 2026 Muhammad Waqas</p>
        <ul className="flex list-none gap-6">
          {CONTACT_LINKS.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                target={link.external ? "_blank" : undefined}
                rel={link.external ? "noopener noreferrer" : undefined}
                className="contact-link contact-quiet inline-block py-1"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <a href="#hero" className="contact-link contact-quiet inline-block py-1">
          Back to top
        </a>
      </div>
    </footer>
  );
}
