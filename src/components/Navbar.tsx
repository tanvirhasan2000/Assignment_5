import { useState } from "react";
import Logo from "./Logo";
import hamburger from "../assets/hamburger.png";

const links = [
  { label: "Home", href: "#home" },
  { label: "Technologies", href: "#technologies" },
  { label: "Projects", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("Home");

  const handleLinkClick = (label: string) => {
    setActive(label);
    setMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/90 backdrop-blur">
      <nav className="mx-auto grid h-16 max-w-7xl grid-cols-[1fr_auto_1fr] items-center px-4 sm:px-6 md:grid-cols-[1fr_auto_1fr] lg:px-8">
        <button
          type="button"
          className="justify-self-start p-1 md:hidden"
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <img src={hamburger} alt="" className="h-6 w-6" />
        </button>

        <div className="md:justify-self-start">
          <Logo collapseName />
        </div>

        <ul className="hidden items-center gap-8 md:flex">
          {links.map(({ label, href }) => (
            <li key={label}>
              <a
                href={href}
                onClick={() => handleLinkClick(label)}
                className={`text-sm font-medium transition-colors hover:text-brand-pink ${
                  active === label ? "text-brand-pink" : "text-slate-700"
                }`}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2 justify-self-end sm:gap-4">
          <button
            type="button"
            className="text-xs font-medium text-slate-700 hover:text-brand-pink sm:text-sm"
          >
            Sign In
          </button>
          <button
            type="button"
            className="rounded-full bg-brand-gradient px-3 py-1.5 text-xs font-semibold text-white shadow-sm transition-opacity hover:opacity-90 sm:px-5 sm:py-2 sm:text-sm"
          >
            Sign Up
          </button>
        </div>
      </nav>

      {menuOpen && (
        <ul className="border-t border-slate-100 bg-white px-4 py-2 md:hidden">
          {links.map(({ label, href }) => (
            <li key={label}>
              <a
                href={href}
                onClick={() => handleLinkClick(label)}
                className={`block py-2.5 text-sm font-medium ${
                  active === label ? "text-brand-pink" : "text-slate-700"
                }`}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
