import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { clientsData } from '../data/clientsData';
import { whatsappHref } from '../data/contactData';

function ClientList({ hidden = false }) {
  return (
    <ul className="flex shrink-0 items-center gap-12 pr-12 sm:gap-16 sm:pr-16" aria-hidden={hidden || undefined}>
      {clientsData.map((client) => (
        <li key={client.name} className="shrink-0" title={client.tagline}>
          <span className="block whitespace-nowrap font-display text-lg font-bold text-ink/70 sm:text-xl">
            {client.name}
          </span>
          <span className="block whitespace-nowrap text-xs text-ink-muted">{client.category}</span>
        </li>
      ))}
    </ul>
  );
}

export default function ClientsSection() {
  return (
    <section aria-labelledby="clients-heading" className="border-y border-line bg-white py-10 sm:py-12">
      <div className="container-site flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h2 id="clients-heading" className="font-sans text-sm font-medium tracking-normal text-ink-soft">
          Trusted by {clientsData.length} leading brands for signage, branding and bulk printing
        </h2>
        <a
          href={whatsappHref('Hi Print N Craft, we want to partner for corporate branding and signage.')}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-sm font-semibold text-ink transition-colors hover:text-accent"
        >
          Corporate partnership enquiry
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>

      {/* Scrolling names; the list is repeated once so the loop is seamless. */}
      <div className="marquee mt-8 flex overflow-hidden">
        <div className="marquee-track flex">
          <ClientList />
          <ClientList hidden />
        </div>
      </div>
    </section>
  );
}
