"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { NAV, PROFILE } from "../content";

export function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-on-field/25 bg-field text-on-field">
      <nav
        aria-label="Primary"
        className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-5 sm:px-8"
      >
        <a href="#top" className="text-sm font-semibold sm:text-base">
          {PROFILE.availability}
        </a>

        <div className="hidden items-center gap-6 lg:flex">
          {NAV.map((item) => (
            <a key={item.href} href={item.href} className="py-2 font-medium decoration-2 underline-offset-4 hover:underline">
              {item.label}
            </a>
          ))}
          <a href={`mailto:${PROFILE.email}`} className="bg-on-field px-4 py-2 font-semibold text-field hover:bg-bar hover:text-on-bar">
            Contact
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          className="-mr-2 p-2.5 lg:hidden"
        >
          {open ? <X className="size-6" aria-hidden="true" /> : <Menu className="size-6" aria-hidden="true" />}
        </button>
      </nav>

      {open ? (
        <div id="mobile-nav" className="border-t border-on-field/25 px-5 pb-4 sm:px-8 lg:hidden">
          {[...NAV, { href: `mailto:${PROFILE.email}`, label: "Contact" }].map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="block border-b border-on-field/25 py-3 text-lg font-semibold last:border-0"
            >
              {item.label}
            </a>
          ))}
        </div>
      ) : null}
    </header>
  );
}
