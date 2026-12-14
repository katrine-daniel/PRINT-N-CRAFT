import React from 'react';
import { ArrowUpRight, FileDown } from 'lucide-react';
import { getAssetUrl } from '../utils/assetHelper';
import { contact, telHref, mailtoHref } from '../data/contactData';
import { address, companyProfilePdf, socialLinks } from '../data/siteData';
import { Logo } from './Navbar';
import { InstagramIcon } from './ui';

const navigation = [
  { name: 'Home', href: '#hero' },
  { name: 'Services', href: '#services' },
  { name: 'Our work', href: '#work' },
  { name: 'About us', href: '#about' },
  { name: 'Instant estimate', href: '#calculator' },
  { name: 'Contact', href: '#contact' },
];

const coreServices = [
  'LED sign boards',
  'GSB glow sign boards',
  'Flex & vinyl printing',
  'Laser cutting & CNC router',
  'SS signs & ACP cladding',
  'Neon signage & gifts',
];

function FooterHeading({ children }) {
  return <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-white/45">{children}</h2>;
}

export default function Footer() {
  return (
    <footer className="bg-ink text-white/75">
      <div className="container-site py-16 sm:py-20">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="sm:col-span-2 lg:col-span-4">
            <Logo dark />
            <p className="mt-6 max-w-sm text-sm leading-relaxed">
              Established in 2012, Print N Craft is Gurugram&apos;s full-service branding, 3D LED signage, CNC carving,
              laser cutting and vinyl printing workshop.
            </p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {socialLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm font-medium text-white transition hover:border-accent hover:bg-accent"
                  >
                    {link.name === 'Instagram' && <InstagramIcon className="h-4 w-4" />}
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label="Footer" className="lg:col-span-2">
            <FooterHeading>Explore</FooterHeading>
            <ul className="mt-5 space-y-3 text-sm">
              {navigation.map((item) => (
                <li key={item.name}>
                  <a href={item.href} className="transition-colors hover:text-white">
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <FooterHeading>Core services</FooterHeading>
            <ul className="mt-5 space-y-3 text-sm">
              {coreServices.map((service) => (
                <li key={service}>
                  <a href="#services" className="transition-colors hover:text-white">
                    {service}
                  </a>
                </li>
              ))}
            </ul>
            <a
              href={getAssetUrl(companyProfilePdf)}
              target="_blank"
              rel="noopener noreferrer"
              download="PrintNCraft-Company-Profile.pdf"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-accent hover:underline"
            >
              <FileDown className="h-4 w-4" aria-hidden="true" />
              Company profile (PDF)
            </a>
          </div>

          <div className="lg:col-span-3">
            <FooterHeading>Contact</FooterHeading>
            <ul className="mt-5 space-y-3 text-sm">
              {[contact.primaryPhone, contact.secondaryPhone, contact.tertiaryPhone].map((phone) => (
                <li key={phone}>
                  <a href={telHref(phone)} className="transition-colors hover:text-white">
                    {phone}
                  </a>
                </li>
              ))}
              <li>
                <a href={mailtoHref(contact.email)} className="break-all transition-colors hover:text-white">
                  {contact.email}
                </a>
              </li>
              <li className="pt-2 leading-relaxed">
                {address.line1}, {address.line2}
                <a
                  href={address.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 flex items-center gap-1 font-semibold text-white hover:text-accent"
                >
                  View on Google Maps
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-site flex flex-col gap-2 py-6 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Print N Craft. All rights reserved. Gurugram, India.</p>
          <p>Your branding, our priority.</p>
        </div>
      </div>
    </footer>
  );
}
