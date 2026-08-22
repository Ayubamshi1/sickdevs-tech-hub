import { Link } from "@tanstack/react-router";
import { site, generalWhatsapp } from "@/config/site";
import { categories } from "@/data/programs";
import logo from "../assets/sickdevs-logo.png";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-24 border-t border-border bg-surface/40">
      <div className="container-page py-14">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Link to="/" className="flex items-center gap-2.5">
              <img
                src={logo}
                alt=""
                width={36}
                height={36}
                className="h-9 w-9"
              />
              <span className="font-display text-lg font-bold">
                SickDevs NG Tech Hub
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm text-muted-foreground">
              {site.description}
            </p>
            <p className="mt-4 text-sm font-medium text-primary">
              {site.tagline}
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {site.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="chip text-xs"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>

          <nav aria-label="Programme categories">
            <h2 className="font-display text-sm font-semibold tracking-wide uppercase">
              Programmes
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {categories.map((c) => (
                <li key={c.slug}>
                  <Link
                    to="/programs"
                    search={{ category: c.name }}
                    className="text-muted-foreground transition-colors hover:text-primary"
                  >
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Site">
            <h2 className="font-display text-sm font-semibold tracking-wide uppercase">
              Explore
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[
                { to: "/about", label: "About the Tech Hub" },
                { to: "/programs", label: "All programmes" },

                { to: "/events", label: "Events" },
                { to: "/blog", label: "Blog" },
                { to: "/faq", label: "FAQ" },
                { to: "/enrol", label: "Enrol now" },
                { to: "/contact", label: "Contact" },
              ].map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    className="text-muted-foreground transition-colors hover:text-primary"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="font-display text-sm font-semibold tracking-wide uppercase">
              Contact
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="transition-colors hover:text-primary"
                >
                  {site.email}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${site.emailAlt}`}
                  className="transition-colors hover:text-primary"
                >
                  {site.emailAlt}
                </a>
              </li>
              <li>
                <a
                  href={site.phoneHref}
                  className="transition-colors hover:text-primary"
                >
                  {site.phoneDisplay}
                </a>
              </li>
              <li>{site.location}</li>
              {site.businessHours.map((h) => (
                <li key={h.days}>
                  <span className="text-foreground">{h.days}:</span> {h.hours}
                </li>
              ))}
            </ul>
            <a
              href={generalWhatsapp()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-base btn-accent mt-5 w-full text-sm"
            >
              Chat on WhatsApp
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {year} {site.parentBrand}. SickDevs NG Tech Hub is the
            technology education arm of {site.parentBrand}.
          </p>
          <nav aria-label="Legal" className="flex flex-wrap gap-x-5 gap-y-2">
            <Link
              to="/privacy"
              className="transition-colors hover:text-primary"
            >
              Privacy Policy
            </Link>
            <Link to="/terms" className="transition-colors hover:text-primary">
              Terms of Service
            </Link>
            <Link
              to="/cookies"
              className="transition-colors hover:text-primary"
            >
              Cookie Policy
            </Link>
            <Link
              to="/disclaimer"
              className="transition-colors hover:text-primary"
            >
              Disclaimer
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
