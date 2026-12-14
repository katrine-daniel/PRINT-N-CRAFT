import React from 'react';
import { ArrowRight, Phone } from 'lucide-react';
import { getAssetUrl } from '../utils/assetHelper';
import { contact, telHref } from '../data/contactData';
import { stats } from '../data/siteData';
import { servicesData } from '../data/servicesData';

// The four process colours of print, used as a small brand detail.
const cmyk = ['#00A3E0', '#E6007E', '#FFD400', '#202020'];

export default function Hero({ onOpenEstimate }) {
  return (
    <section id="hero" className="relative overflow-hidden pb-16 pt-28 sm:pt-32 lg:pb-24 lg:pt-36">
      {/* Soft sand panel behind the image column */}
      <div
        className="absolute inset-y-0 right-0 hidden w-[38%] rounded-bl-[4rem] bg-sand lg:block"
        aria-hidden="true"
      />

      <div className="container-site relative grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Copy */}
        <div className="lg:col-span-6 xl:col-span-6">
          <p className="reveal is-visible inline-flex items-center gap-3 rounded-full border border-line bg-white py-1.5 pl-2 pr-4 text-xs font-medium text-ink-soft sm:text-sm">
            <span className="flex gap-1" aria-hidden="true">
              {cmyk.map((colour) => (
                <span key={colour} className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: colour }} />
              ))}
            </span>
            Printing &amp; signage studio in Gurugram, since 2012
          </p>

          <h1 className="mt-6 text-[2.6rem] font-extrabold leading-[1.04] sm:text-6xl lg:text-[4.25rem] xl:text-[4.75rem]">
            Your Ideas.
            <br />
            <span className="relative inline-block">
              Beautifully
              <svg
                className="absolute -bottom-2 left-0 h-3 w-full text-accent sm:-bottom-3"
                viewBox="0 0 300 12"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path d="M2 9C60 3 140 2 298 7" stroke="currentColor" strokeWidth="4" strokeLinecap="round" fill="none" />
              </svg>
            </span>{' '}
            Printed.
          </h1>

          <p className="mt-7 max-w-xl text-base leading-relaxed text-ink-soft sm:text-lg">
            From 3D LED channel letters and neon signs to laser-cut jali, ACP facades, flex and vinyl prints and
            corporate gifts, we design, produce and install everything in our own workshop.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a href="#services" className="btn-primary">
              Explore Our Services
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <button type="button" onClick={onOpenEstimate} className="btn-outline">
              Get a Quote
            </button>
          </div>

          <a
            href={telHref(contact.primaryPhone)}
            className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-ink-soft transition-colors hover:text-ink"
          >
            <Phone className="h-4 w-4 text-accent" aria-hidden="true" />
            Prefer to talk? Call <span className="font-semibold text-ink">{contact.primaryPhone}</span>
          </a>

          <dl className="mt-12 grid max-w-lg grid-cols-3 gap-4 border-t border-line pt-8">
            {stats.map((stat) => (
              <div key={stat.label} className="flex flex-col">
                <dt className="order-2 mt-1 text-xs leading-snug text-ink-muted sm:text-sm">{stat.label}</dt>
                <dd className="font-display text-2xl font-extrabold text-ink sm:text-3xl">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Image composition */}
        <div className="relative lg:col-span-6 xl:col-span-6">
          <div className="relative mx-auto grid max-w-xl grid-cols-6 grid-rows-6 gap-3 sm:gap-4 lg:ml-auto lg:mr-0">
            <figure className="col-span-4 row-span-6 overflow-hidden rounded-card bg-sand shadow-lift">
              <img
                src={getAssetUrl('work/cafe-by-fiano-sign.webp')}
                alt="Pink acrylic LED sign for Cafe by Fiano, made by Print N Craft"
                width="1000"
                height="835"
                fetchPriority="high"
                className="aspect-[4/5] h-full w-full object-cover"
              />
            </figure>
            <figure className="col-span-2 row-span-3 overflow-hidden rounded-card bg-sand shadow-soft">
              <img
                src={getAssetUrl('work/neon-sign.webp')}
                alt="LED neon sign of pencils and brushes in a shop window"
                width="460"
                height="1000"
                className="h-full w-full object-cover"
              />
            </figure>
            <figure className="col-span-2 row-span-3 overflow-hidden rounded-card bg-sand shadow-soft">
              <img
                src={getAssetUrl('work/sapna-makeover-logo-sign.webp')}
                alt="Round acrylic logo sign for Sapna Makeover on a lit salon wall"
                width="750"
                height="1000"
                className="h-full w-full object-cover"
              />
            </figure>

            <div className="absolute -bottom-6 left-4 flex items-center gap-3 rounded-2xl border border-line bg-white px-4 py-3 shadow-lift sm:left-6">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent-soft font-display text-sm font-extrabold text-accent">
                {servicesData.length}
              </span>
              <span className="text-sm leading-tight">
                <span className="block font-semibold text-ink">Services under one roof</span>
                <span className="text-ink-muted">Design to installation</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
