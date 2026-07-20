import { useState } from "react";
import { NavLink } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import logo from "../assets/gmt-logo.png";
import { contactInfo } from "../data/products";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Us" },
  { to: "/products", label: "Products" },
  { to: "/contact", label: "Contact Us" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 shadow-md">
      <div className="bg-brand-bg text-brand-cream text-xs sm:text-sm">
        <div className="mx-auto max-w-6xl px-4 py-2 flex items-center justify-between gap-2">
          <span className="truncate">{contactInfo.address}</span>
          <a
            href={`tel:${contactInfo.phoneHref}`}
            className="shrink-0 hover:text-brand-gold-light transition-colors"
          >
            {contactInfo.phone}
          </a>
        </div>
      </div>

      <div className="bg-brand-cream/95 backdrop-blur supports-[backdrop-filter]:bg-brand-cream/80">
        <div className="mx-auto max-w-6xl px-4 py-2.5 sm:py-3 flex items-center justify-between">
          <NavLink to="/" className="flex items-center gap-2.5 sm:gap-3 min-w-0">
            <img
              src={logo}
              alt="GMT International logo"
              className="h-11 w-11 sm:h-14 sm:w-14 rounded-full object-cover shrink-0"
            />
            <div className="leading-tight min-w-0">
              <div className="font-display font-semibold text-base sm:text-lg text-brand-bg truncate">
                GMT International
              </div>
              <div className="text-[11px] sm:text-xs text-brand-gold-dark truncate">Goswami Traders</div>
            </div>
          </NavLink>

          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === "/"}
                className={({ isActive }) =>
                  `relative font-medium transition-colors py-1 ${
                    isActive ? "text-brand-gold-dark" : "text-brand-bg hover:text-brand-gold-dark"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {link.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-underline"
                        className="absolute left-0 -bottom-1 h-0.5 w-full bg-brand-gold-dark rounded-full"
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
            <NavLink
              to="/contact"
              className="rounded-full bg-brand-bg text-brand-cream px-5 py-2 font-medium hover:bg-brand-bg-light transition-colors"
            >
              Get Enquiry
            </NavLink>
          </nav>

          <button
            className="md:hidden text-brand-bg p-1"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              {menuOpen ? (
                <path d="M6 6l12 12M18 6l-12 12" strokeLinecap="round" />
              ) : (
                <path d="M3 6h18M3 12h18M3 18h18" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>

        <AnimatePresence initial={false}>
          {menuOpen && (
            <motion.nav
              key="mobile-nav"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: "easeInOut" }}
              className="md:hidden overflow-hidden"
            >
              <div className="flex flex-col gap-1 px-4 pb-4">
                {navLinks.map((link) => (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    end={link.to === "/"}
                    onClick={() => setMenuOpen(false)}
                    className={({ isActive }) =>
                      `py-2.5 font-medium border-b border-brand-gold/20 ${
                        isActive ? "text-brand-gold-dark" : "text-brand-bg"
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                ))}
                <NavLink
                  to="/contact"
                  onClick={() => setMenuOpen(false)}
                  className="mt-3 rounded-full bg-brand-bg text-brand-cream px-5 py-2.5 font-medium text-center"
                >
                  Get Enquiry
                </NavLink>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
