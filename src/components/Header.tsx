import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { site, generalWhatsapp } from "@/config/site";
import logo from "@/assets/sickdevs-logo.png";

const nav = [
  { to: "/", label: "Home" },
  { to: "/programs", label: "Programmes" },
  { to: "/about", label: "About" },

  { to: "/events", label: "Events" },
  { to: "/blog", label: "Blog" },
  { to: "/contact", label: "Contact" },
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`sticky top-0 isolate z-[100] backdrop-blur-md transition-colors duration-300 ${
        scrolled
          ? "border-b border-border bg-background/90"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="container-page flex h-16 items-center justify-between gap-4 md:h-20">
        <Link
          to="/"
          className="flex items-center gap-2.5"
          onClick={() => setOpen(false)}
        >
          <img src={logo} alt="" width={32} height={32} className="h-8 w-8" />
          <span className="font-display text-base leading-tight font-bold tracking-tight md:text-lg">
            SickDevs NG
            <span className="block text-[0.65rem] font-medium tracking-[0.22em] text-primary uppercase">
              Tech Hub
            </span>
          </span>
        </Link>

        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-1 lg:flex"
        >
          {nav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: item.to === "/" }}
              className="rounded-full px-3.5 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground data-[status=active]:bg-surface data-[status=active]:text-primary"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <Link to="/enrol" className="btn-base btn-primary text-sm">
            Enrol Now
          </Link>
        </div>

        <button
          type="button"
          className="btn-base btn-outline px-3 py-2 lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <span aria-hidden className="text-lg leading-none">
            {open ? "\u2715" : "\u2630"}
          </span>
        </button>
      </div>

      {open &&
        createPortal(
          <div
            id="mobile-nav"
            className="fixed inset-0 top-16 z-[999] overflow-y-auto border-t border-border bg-background lg:hidden md:top-20"
          >
            <nav
              aria-label="Mobile navigation"
              className="container-page grid gap-1 py-6"
            >
              {nav.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  activeOptions={{ exact: item.to === "/" }}
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-3 py-3 text-base font-medium text-muted-foreground data-[status=active]:bg-surface data-[status=active]:text-primary"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                to="/faq"
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-3 text-base font-medium text-muted-foreground"
              >
                FAQ
              </Link>
              <div className="mt-4 grid gap-3">
                <Link
                  to="/enrol"
                  onClick={() => setOpen(false)}
                  className="btn-base btn-primary w-full"
                >
                  Enrol Now
                </Link>
                <a
                  href={generalWhatsapp()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-base btn-outline w-full"
                >
                  Chat on WhatsApp
                </a>
              </div>
              <p className="mt-6 text-xs text-muted-foreground">{site.tagline}</p>
            </nav>
          </div>,
          document.body,
        )}
    </header>
  );
}
