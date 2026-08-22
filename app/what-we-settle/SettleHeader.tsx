"use client";

import { useState } from "react";
import Link from "next/link";
import { WHATSAPP_RATE_URL } from "../links";

const headerLinks = [
  ["What we pay", "#payments"],
  ["Who it's for", "#who"],
  ["How it works", "#process"],
];

export default function SettleHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="wwp-header">
      <Link className="wwp-brand" href="/" aria-label="Barrel home">barrel<span>.</span></Link>
      <nav className="wwp-desktop-nav" aria-label="Settlement page navigation">
        {headerLinks.map(([label, href]) => <a href={href} key={href}>{label}</a>)}
      </nav>
      <a className="wwp-rate" href={WHATSAPP_RATE_URL}>Get Started</a>
      <button
        className="wwp-mobile-menu-toggle"
        type="button"
        aria-controls="wwp-mobile-navigation"
        aria-expanded={open}
        onClick={() => setOpen((current) => !current)}
      >
        {open ? "Close" : "Menu"}
      </button>
      {open && (
        <nav className="wwp-mobile-nav" id="wwp-mobile-navigation" aria-label="Mobile settlement page navigation">
          {headerLinks.map(([label, href]) => (
            <a href={href} key={href} onClick={() => setOpen(false)}>{label}<span>↗</span></a>
          ))}
          <a href={WHATSAPP_RATE_URL} onClick={() => setOpen(false)}>Get Started<span>↗</span></a>
        </nav>
      )}
    </header>
  );
}
