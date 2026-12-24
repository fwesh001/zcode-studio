"use client";
import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight, Mail, MessageCircle } from "lucide-react";
import { site, whatsappLink } from "@/lib/data";
import { ThemeToggleNav, ThemeUpgradeButton, ThemeShortcut } from "@/components/theme-toggle";

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2 font-black text-lg" aria-label="ZCODE Studio home">
      <span className="logo-mark relative grid place-items-center w-10 h-10 rounded-[10px] border-[3px] border-black text-white text-xl" style={{ background: "#0B6B4F", boxShadow: "3px 3px 0 #111" }}>
        Z<span className="absolute bottom-1 right-1 w-2.5 h-2.5 rounded-full border-2 border-black" style={{ background: "#E8A33D" }} />
      </span>
      ZCODE<span className="hidden sm:inline" style={{ color: "#0B6B4F" }}>Studio</span>
    </Link>
  );
}

export function Header() {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) return null;
  const [open, setOpen] = useState(false);
  const links = [["Work", "/work"], ["Services", "/services"], ["Pricing", "/pricing"], ["About", "/about"]];
  return (
    <header className="site-header sticky top-0 z-50 border-b-[3px] border-black" style={{ background: "#FAF6EE" }}>
      <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between gap-3">
        <Logo />
        <nav className="hidden md:flex items-center gap-6 font-bold" aria-label="Main">
          {links.map(([t, h]) => <Link key={h} href={h} className="hover:underline underline-offset-4">{t}</Link>)}
          <ThemeToggleNav />
          <Link href="/contact" className="btn btn-gold !min-h-[44px] !py-2">Start a project <ArrowUpRight size={18} /></Link>
        </nav>
        <div className="md:hidden ml-auto flex items-center gap-2">
          <ThemeToggleNav />
          <button className="menu-btn grid place-items-center w-11 h-11 shrink-0 border-[3px] border-black rounded-[10px] bg-white" style={{ boxShadow: "3px 3px 0 #111" }}
            aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="md:hidden border-t-[3px] border-black px-4 py-4 grid gap-3 font-extrabold text-lg" aria-label="Mobile">
          {links.map(([t, h]) => <Link key={h} href={h} onClick={() => setOpen(false)}>{t}</Link>)}
          <Link href="/contact" onClick={() => setOpen(false)} className="btn btn-gold justify-center">Start a project <ArrowUpRight size={18} /></Link>
        </nav>
      )}
    </header>
  );
}

export function Marquee() {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) return null;
  const items = "FRONTEND ✦ GRAPHICS ✦ BRANDS ✦ WEBSITES ✦ PRODUCTS ✦ ABUJA → WORLDWIDE ✦ ";
  return <div className="marquee" aria-hidden="true"><span className="marquee-track">{items.repeat(4)}</span></div>;
}

export function Footer() {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) return null;
  return (
    <footer className="site-footer border-t-[3px] border-black mt-20" style={{ background: "#111", color: "#FAF6EE" }}>
      <div className="mx-auto max-w-6xl px-4 py-12 grid gap-8 md:grid-cols-3">
        <div>
          <p className="text-3xl font-black">ZCODE Studio</p>
          <p className="mt-2 opacity-80">{site.tagline}.<br />{site.altTagline}.</p>
          <p className="mono text-sm mt-4">Abuja, Nigeria · Working worldwide</p>
        </div>
        <nav className="grid gap-2 font-bold content-start" aria-label="Footer">
          <Link href="/work">Work</Link><Link href="/services">Services</Link>
          <Link href="/pricing">Pricing</Link><Link href="/about">About</Link><Link href="/contact">Contact</Link>
        </nav>
        <div className="grid gap-3 content-start">
          <a className="btn btn-gold justify-center" href={`mailto:${site.email}`}><Mail size={18} /> {site.email}</a>
          {whatsappLink && <a className="btn btn-green justify-center" href={whatsappLink} target="_blank" rel="noreferrer"><MessageCircle size={18} /> WhatsApp us</a>}
          <p className="text-sm opacity-80">Founder: <a className="underline" href="https://zabdiel.tech">zabdiel.tech</a> · <a className="underline" href="https://zabdiel.cv">zabdiel.cv</a> · <a className="underline" href="https://github.com/fwesh001">GitHub</a></p>
        </div>
      </div>
      <div className="px-4 pb-12"><ThemeUpgradeButton /></div>
      <ThemeShortcut />
      <div className="border-t border-white/20 py-4 px-4 text-center text-sm opacity-70">
        <p>ZCODE Studio — Registered with SMEDAN (Small and Medium Enterprises Development Agency of Nigeria) · <a className="underline" href="/SMEDAN-ZCODE-Studio-Certificate.pdf" target="_blank" rel="noreferrer">View certificate</a></p>
        <p className="mt-1">© 2026 ZCODE Studio · Booking new projects · Replies within 1 business day</p>
      </div>
    </footer>
  );
}

export function StickyCTA() {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) return null;
  return (
    <div className="fixed bottom-3 inset-x-3 z-40 md:hidden">
      <Link href="/contact" className="btn btn-gold w-full justify-center text-base">Start a project <ArrowUpRight size={18} /></Link>
    </div>
  );
}
