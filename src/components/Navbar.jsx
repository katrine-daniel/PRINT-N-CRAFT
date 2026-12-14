import React, { useEffect, useState } from 'react';
import { ArrowRight, FileDown, Menu, Phone, X } from 'lucide-react';
import { getAssetUrl } from '../utils/assetHelper';
import { contact, telHref } from '../data/contactData';
import { companyProfilePdf } from '../data/siteData';

const navLinks = [
  { name: 'Services', href: '#services' },
  { name: 'Our Work', href: '#work' },
  { name: 'About', href: '#about' },
  { name: 'Estimator', href: '#calculator' },
  { name: 'Contact', href: '#contact' },
];

export function Logo({ dark = false }) {
  return (
    <a href="#hero" className="flex shrink-0 items-center gap-3" aria-label="Print N Craft, back to top">
      <img
        src={getAssetUrl('cmyk_logo.jpg')}
        alt=""
        width="40"
        height="36"
        className={`h-9 w-10 object-contain ${dark ? 'rounded-md bg-white p-0.5' : 'mix-blend-multiply'}`}
      />
      <span className="leading-none">
        <span className={`block font-display text-lg font-extrabold tracking-tight ${dark ? 'text-white' : 'text-ink'}`}>
          Print <span className="text-accent">N</span> Craft
        </span>
        <span className={`mt-1 block text-[11px] font-medium ${dark ? 'text-white/60' : 'text-ink-muted'}`}>
          Your branding, our priority
        </span>
      </span>
    </a>
  );
}

export default function Navbar({ onOpenEstimate }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close the mobile menu with Escape, and when the screen grows to desktop width.
  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKeyDown = (event) => event.key === 'Escape' && setMenuOpen(false);
    const desktop = window.matchMedia('(min-width: 1024px)');
    const onResize = () => desktop.matches && setMenuOpen(false);
    window.addEventListener('keydown', onKeyDown);
    desktop.addEventListener('change', onResize);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      desktop.removeEventListener('change', onResize);
    };
  }, [menuOpen]);

  const solid = isScrolled || menuOpen;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,border-color] duration-300 ${
        menuOpen
          ? 'border-b border-line bg-paper shadow-lift'
          : solid
            ? 'border-b border-line bg-paper/90 shadow-[0_6px_24px_-18px_rgba(32,32,32,0.35)] backdrop-blur-md'
            : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="container-site flex h-[4.5rem] items-center justify-between gap-6">
        <Logo />

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="rounded-full px-4 py-2 text-sm font-medium text-ink-soft transition-colors hover:bg-sand hover:text-ink"
            >
              {link.name}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <a
            href={telHref(contact.primaryPhone)}
            className="hidden items-center gap-2 rounded-full px-3 py-2 text-sm font-semibold text-ink transition-colors hover:text-accent xl:inline-flex"
          >
            <Phone className="h-4 w-4 text-accent" aria-hidden="true" />
            {contact.primaryPhone}
          </a>
          <a
            href={getAssetUrl(companyProfilePdf)}
            target="_blank"
            rel="noopener noreferrer"
            download="PrintNCraft-Company-Profile.pdf"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-white text-ink transition hover:border-ink"
            title="Download company profile (PDF)"
            aria-label="Download company profile (PDF)"
          >
            <FileDown className="h-4 w-4" />
          </a>
          <button type="button" onClick={onOpenEstimate} className="btn-primary !px-5 !py-2.5">
            Get a Quote
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-white text-ink transition hover:border-ink lg:hidden"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile menu: the grid-rows transition animates its height without measuring it. */}
      <div
        id="mobile-menu"
        className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out lg:hidden ${
          menuOpen ? 'grid-rows-[1fr] opacity-100' : 'pointer-events-none grid-rows-[0fr] opacity-0'
        }`}
        aria-hidden={!menuOpen}
      >
        <div className="overflow-hidden">
          <nav aria-label="Mobile" className="container-site border-t border-line pb-6 pt-3">
            <ul className="divide-y divide-line">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    tabIndex={menuOpen ? 0 : -1}
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center justify-between py-3.5 font-display text-lg font-semibold text-ink"
                  >
                    {link.name}
                    <ArrowRight className="h-4 w-4 text-ink-muted" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <button
                type="button"
                tabIndex={menuOpen ? 0 : -1}
                onClick={() => {
                  setMenuOpen(false);
                  onOpenEstimate();
                }}
                className="btn-primary w-full"
              >
                Get a Quote
              </button>
              <a href={telHref(contact.primaryPhone)} tabIndex={menuOpen ? 0 : -1} className="btn-outline w-full">
                <Phone className="h-4 w-4 text-accent" aria-hidden="true" />
                Call {contact.primaryPhone}
              </a>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}
