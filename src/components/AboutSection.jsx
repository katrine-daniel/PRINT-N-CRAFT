import React from 'react';
import { MapPin } from 'lucide-react';
import { getAssetUrl } from '../utils/assetHelper';
import { address, principles } from '../data/siteData';
import { Reveal } from './ui';

const highlights = [
  {
    title: 'Established in 2012',
    text: 'Print N Craft has been providing high-quality branding and printing services for over a decade. Located in the heart of Gurugram, we have grown into a one-stop shop for all printing needs.',
  },
  {
    title: 'End-to-end solutions',
    text: 'Branding, flex and vinyl print, laser cutting, 3D printing, CNC router carving, ACP cladding, stainless-steel signs, LED neon signage and customised corporate gifts, all under one roof.',
  },
  {
    title: 'Client-centric commitment',
    text: 'Our experienced team works closely with you to understand your exact vision, with competitive pricing, rapid turnaround and precision manufacturing.',
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="section">
      <div className="container-site">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal className="relative order-2 lg:order-1">
            <div className="overflow-hidden rounded-card bg-sand shadow-soft">
              <img
                src={getAssetUrl('work/cafe-by-fiano-storefront.webp')}
                alt="Cafe by Fiano storefront at dusk with its lit sign by Print N Craft"
                width="1000"
                height="459"
                loading="lazy"
                className="aspect-[4/3] w-full object-cover sm:aspect-[16/10]"
              />
            </div>
            <div className="absolute -bottom-6 right-4 max-w-[17rem] rounded-2xl bg-ink p-5 text-white shadow-lift sm:right-8">
              <p className="flex items-start gap-2 text-sm leading-snug">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <span>
                  <span className="font-semibold">{address.line1}</span>, {address.line2}
                </span>
              </p>
              <a
                href={address.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-block text-sm font-semibold text-accent hover:underline"
              >
                Open in Google Maps →
              </a>
            </div>
          </Reveal>

          <div className="order-1 lg:order-2">
            <Reveal>
              <span className="eyebrow">About us</span>
              <h2 className="mt-4 text-3xl font-bold leading-[1.15] sm:text-4xl lg:text-[2.75rem]">
                Gurugram&apos;s branding and printing workshop since 2012
              </h2>
              <p className="mt-4 text-base leading-relaxed text-ink-soft sm:text-lg">
                High-precision branding, illuminated signage, 3D laser cuts and custom corporate products, made with
                uncompromising quality.
              </p>
            </Reveal>

            <dl className="mt-10 space-y-7">
              {highlights.map((item, index) => (
                <Reveal key={item.title} delay={index * 80} className="flex gap-5">
                  <span className="font-display text-sm font-bold text-accent">{String(index + 1).padStart(2, '0')}</span>
                  <div>
                    <dt className="font-display text-lg font-bold text-ink">{item.title}</dt>
                    <dd className="mt-1.5 text-sm leading-relaxed text-ink-soft sm:text-[15px]">{item.text}</dd>
                  </div>
                </Reveal>
              ))}
            </dl>
          </div>
        </div>

        {/* Vision, mission and values */}
        <div className="mt-24 grid gap-5 md:grid-cols-3">
          {principles.map((item, index) => (
            <Reveal key={item.title} delay={index * 90} className="rounded-card bg-sand p-7 sm:p-8">
              <h3 className="text-xl font-bold">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft">{item.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
