import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { servicesData } from '../data/servicesData';
import { featuredServiceIds } from '../data/siteData';
import { whatsappHref } from '../data/contactData';
import { getAssetUrl } from '../utils/assetHelper';
import { Reveal, SectionHeader, WhatsAppIcon } from './ui';

const featured = featuredServiceIds
  .map((id) => servicesData.find((service) => service.id === id))
  .filter(Boolean);

export default function FeaturedProducts({ onSelectService }) {
  return (
    <section id="products" className="section">
      <div className="container-site">
        <SectionHeader
          eyebrow="Popular products"
          title="Our most requested pieces"
          intro="The signs and finishes our clients order most. Ask for a quote on WhatsApp, or open the details for materials and specifications."
        />

        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {featured.map((product, index) => (
            <Reveal key={product.id} delay={index * 80} className="group flex flex-col">
              <button
                type="button"
                onClick={() => onSelectService(product)}
                className="relative block overflow-hidden rounded-card bg-sand text-left"
                aria-label={`View details of ${product.title}`}
              >
                <img
                  src={getAssetUrl(product.image)}
                  alt=""
                  width="1024"
                  height="1024"
                  loading="lazy"
                  className="img-zoom aspect-[4/3] w-full object-cover xl:aspect-[4/5]"
                />
                <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1 text-xs font-semibold text-ink shadow-soft">
                  {product.badge}
                </span>
              </button>

              <div className="flex flex-1 flex-col pt-5">
                <h3 className="text-lg font-bold leading-snug">{product.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{product.tagline}</p>
                <p className="mt-3 text-sm text-ink-muted">
                  From{' '}
                  <span className="font-display text-base font-bold text-ink">
                    ₹{product.estimatedRatePerSqFt.toLocaleString('en-IN')}
                  </span>{' '}
                  / sq.ft approx
                </p>
                <div className="mt-auto flex gap-2 pt-5">
                  <a
                    href={whatsappHref(
                      `Hi Print N Craft, I would like a quote for: *${product.title}*. Please share price and lead time.`,
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-dark flex-1 !px-4 !py-3"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    Enquire
                  </a>
                  <button
                    type="button"
                    onClick={() => onSelectService(product)}
                    className="btn-outline !px-4 !py-3"
                  >
                    Details
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
