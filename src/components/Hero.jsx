import React from 'react';
import { ArrowRight, Phone } from 'lucide-react';
import { getAssetUrl } from '../utils/assetHelper';
import { contact, telHref } from '../data/contactData';
import { stats } from '../data/siteData';
import { servicesData } from '../data/servicesData';

// The four process colours of print, used as a small brand detail.
const cmyk = ['#00A3E0', '#E6007E', '#FFD400', '#202020'];

// Real installations that float around the workshop illustration.
const highlights = [
  { image: 'work/cafe-by-fiano-sign.webp', label: 'LED sign', client: 'Cafe by Fiano', width: 1000, height: 835 },
  { image: 'work/neon-sign.webp', label: 'Neon signage', client: 'Custom LED neon', width: 460, height: 1000 },
];

export default function Hero({ onOpenEstimate }) {
  return (
    <section
      id="hero"
      className="relative flex items-center overflow-hidden pb-16 pt-28 sm:pt-32 lg:min-h-[min(100svh,58rem)] lg:pb-20 lg:pt-28"
    >
      {/* Background: a faint dot grid and soft CMYK glows behind the artwork */}
      <div className="dot-grid absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -right-24 top-16 h-[26rem] w-[26rem] rounded-full bg-accent/25 blur-3xl sm:h-[34rem] sm:w-[34rem]" />
        <div className="absolute right-[28%] top-[55%] h-72 w-72 rounded-full bg-[#E6007E]/10 blur-3xl" />
        <div className="absolute right-[8%] top-[70%] h-64 w-64 rounded-full bg-[#00A3E0]/10 blur-3xl" />
      </div>

      <div className="container-site relative grid w-full items-center gap-14 lg:grid-cols-12 lg:gap-8">
        {/* Copy */}
        <div className="lg:col-span-6">
          <p className="inline-flex items-center gap-3 rounded-full border border-line bg-white/80 py-1.5 pl-2 pr-4 text-xs font-medium text-ink-soft shadow-soft backdrop-blur sm:text-sm">
            <span className="flex gap-1" aria-hidden="true">
              {cmyk.map((colour) => (
                <span key={colour} className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: colour }} />
              ))}
            </span>
            Printing &amp; signage studio in Gurugram, since 2012
          </p>

          <h1 className="mt-6 text-[2.6rem] font-extrabold leading-[1.04] tracking-tight sm:text-6xl lg:text-[4rem] xl:text-[4.6rem]">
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
            </span>
            <br />
            <span className="text-accent">Printed.</span>
          </h1>

          <p className="mt-7 max-w-xl text-base leading-relaxed text-ink-soft sm:text-lg">
            From 3D LED channel letters and neon signs to laser-cut jali, ACP facades, flex and vinyl prints and
            corporate gifts, we design, produce and install everything in our own workshop.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a href="#services" className="btn-primary shadow-[0_12px_30px_-10px_rgba(244,119,56,0.7)]">
              Explore Our Services
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <button type="button" onClick={onOpenEstimate} className="btn-outline bg-white">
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

          <dl className="mt-10 grid max-w-xl grid-cols-3 divide-x divide-line rounded-2xl border border-line bg-white/80 shadow-soft backdrop-blur">
            {stats.map((stat) => (
              <div key={stat.label} className="flex flex-col px-4 py-4 sm:px-6">
                <dt className="order-2 mt-1 text-xs leading-snug text-ink-muted sm:text-sm">{stat.label}</dt>
                <dd className="font-display text-xl font-extrabold text-ink sm:text-3xl">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Workshop illustration with real installations around it */}
        <div className="relative lg:col-span-6">
          <div className="relative mx-auto max-w-[42rem] sm:px-8 lg:mr-0 lg:px-0">
            <figure className="relative">
              {/* Warm stage behind the team; the illustration's white background blends into it */}
              <div
                className="absolute inset-x-[4%] bottom-[2%] top-[10%] rounded-[50%] bg-gradient-to-br from-[#FDE3D3] via-accent-soft to-sand"
                aria-hidden="true"
              />
              <div
                className="absolute inset-x-[18%] bottom-[6%] h-[12%] rounded-[50%] bg-ink/10 blur-2xl"
                aria-hidden="true"
              />
              <img
                src={getAssetUrl('clean_artisan_hero.jpg')}
                alt="The Print N Craft team printing, cutting, heat-pressing and packing orders in the workshop"
                width="1024"
                height="682"
                fetchPriority="high"
                className="relative h-auto w-full mix-blend-multiply [mask-image:radial-gradient(ellipse_90%_85%_at_50%_50%,black_75%,transparent_100%)]"
              />
              <figcaption className="absolute -top-2 right-2 flex items-center gap-2 rounded-full border border-line bg-white/90 px-3.5 py-1.5 text-xs font-semibold text-ink-soft shadow-soft sm:right-4 sm:top-0 sm:text-sm">
                <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60 motion-reduce:animate-none" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-accent" />
                </span>
                Inside our Gurugram workshop
              </figcaption>
            </figure>

            {/* Floating photos of real work (hidden at lg, where the column is too narrow) */}
            {highlights.map((item, index) => (
              <figure
                key={item.image}
                className={`absolute hidden w-32 rounded-2xl bg-white p-1.5 shadow-lift sm:block lg:hidden xl:block xl:w-36 ${
                  index === 0 ? 'float-a -left-2 -top-10 xl:-left-6 xl:-top-16 2xl:-left-12' : 'float-b -bottom-12 -right-2 xl:-bottom-20 xl:right-0 2xl:-right-16'
                }`}
              >
                <img
                  src={getAssetUrl(item.image)}
                  alt={`${item.label} made by Print N Craft: ${item.client}`}
                  width={item.width}
                  height={item.height}
                  className="aspect-[4/5] w-full rounded-xl object-cover"
                />
                <figcaption className="px-1.5 pb-1 pt-2 text-[11px] leading-tight">
                  <span className="block font-semibold text-ink">{item.label}</span>
                  <span className="text-ink-muted">{item.client}</span>
                </figcaption>
              </figure>
            ))}

            <div className="mt-4 flex w-fit items-center gap-3 rounded-2xl border border-line bg-white px-4 py-3 shadow-lift sm:absolute sm:-bottom-4 sm:left-14 sm:mt-0 lg:left-6">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent font-display text-sm font-extrabold text-white">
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
