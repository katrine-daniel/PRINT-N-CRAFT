import React, { useMemo, useRef, useState } from 'react';
import { ArrowUpRight, Search, X } from 'lucide-react';
import { servicesData } from '../data/servicesData';
import { serviceCategories } from '../data/siteData';
import { getAssetUrl } from '../utils/assetHelper';
import { Reveal, SectionHeader } from './ui';

const ALL = 'All';
// Services shown before "Show all" when no filter or search is active.
const PREVIEW_COUNT = 9;

export default function ServicesGrid({ onSelectService }) {
  const [activeCategory, setActiveCategory] = useState(ALL);
  const [searchQuery, setSearchQuery] = useState('');
  const [showAll, setShowAll] = useState(false);
  const catalogueRef = useRef(null);

  const countByCategory = useMemo(() => {
    const counts = {};
    servicesData.forEach((service) => {
      counts[service.category] = (counts[service.category] || 0) + 1;
    });
    return counts;
  }, []);

  const filteredServices = servicesData.filter((service) => {
    const matchesCategory = activeCategory === ALL || service.category === activeCategory;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      service.title.toLowerCase().includes(q) ||
      service.shortDesc.toLowerCase().includes(q) ||
      service.materials.some((material) => material.toLowerCase().includes(q));
    return matchesCategory && matchesSearch;
  });

  const isUnfiltered = activeCategory === ALL && !searchQuery.trim();
  const visibleServices =
    isUnfiltered && !showAll ? filteredServices.slice(0, PREVIEW_COUNT) : filteredServices;

  const openCategory = (name) => {
    setActiveCategory(name);
    setSearchQuery('');
    catalogueRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const chips = [ALL, ...serviceCategories.map((category) => category.name)];

  return (
    <section id="services" className="section">
      <div className="container-site">
        <SectionHeader
          eyebrow="What we do"
          title="Everything your brand needs, made under one roof"
          intro="Signage, printing, cutting, facades and gifts, all produced in our own Gurugram workshop. Pick a category to see every service with materials and starting rates."
        />

        {/* Category cards */}
        <div className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {serviceCategories.map((category, index) => (
            <Reveal key={category.name} delay={(index % 3) * 90}>
              <button
                type="button"
                onClick={() => openCategory(category.name)}
                className="group relative block w-full overflow-hidden rounded-card bg-ink text-left"
              >
                <img
                  src={getAssetUrl(category.image)}
                  alt=""
                  width="1024"
                  height="1024"
                  loading="lazy"
                  className="img-zoom aspect-[4/3] w-full object-cover opacity-90"
                />
                <span
                  className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent"
                  aria-hidden="true"
                />
                <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-6">
                  <span>
                    <span className="text-xs font-medium uppercase tracking-[0.16em] text-white/70">
                      {countByCategory[category.name] || 0} services
                    </span>
                    <span className="mt-1 block font-display text-2xl font-bold text-white">{category.name}</span>
                    <span className="mt-1.5 block max-w-xs text-sm leading-snug text-white/75">{category.desc}</span>
                  </span>
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-ink transition duration-300 group-hover:rotate-45 group-hover:bg-accent group-hover:text-white">
                    <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
                  </span>
                </span>
              </button>
            </Reveal>
          ))}
        </div>

        {/* Full catalogue */}
        <div ref={catalogueRef} id="catalogue" className="scroll-mt-24 pt-20 sm:pt-24">
          <Reveal className="flex flex-col gap-5 border-b border-line pb-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h3 className="text-2xl font-bold sm:text-3xl">All {servicesData.length} services &amp; rates</h3>
              <p className="mt-2 text-sm text-ink-soft">
                Indicative starting rates. Open a service for full specifications and an exact quote.
              </p>
            </div>
            <div className="relative w-full lg:w-80">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" aria-hidden="true" />
              <label htmlFor="service-search" className="sr-only">
                Search services or materials
              </label>
              <input
                id="service-search"
                type="search"
                placeholder="Search services or materials"
                value={searchQuery}
                onChange={(event) => {
                  // A new search looks across every category; a chip can narrow it again afterwards.
                  if (!searchQuery && event.target.value) setActiveCategory(ALL);
                  setSearchQuery(event.target.value);
                }}
                className="field rounded-full pl-11"
              />
            </div>
          </Reveal>

          <div className="-mx-5 mt-6 overflow-x-auto px-5 pb-1 sm:mx-0 sm:px-0" role="group" aria-label="Filter by category">
            <div className="flex w-max gap-2 sm:w-auto sm:flex-wrap">
              {chips.map((chip) => {
                const isActive = activeCategory === chip;
                return (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => setActiveCategory(chip)}
                    aria-pressed={isActive}
                    className={`whitespace-nowrap rounded-full border px-4 py-2 text-sm font-medium transition ${
                      isActive
                        ? 'border-ink bg-ink text-white'
                        : 'border-line bg-white text-ink-soft hover:border-ink/40 hover:text-ink'
                    }`}
                  >
                    {chip}
                    <span className={`ml-1.5 text-xs ${isActive ? 'text-white/60' : 'text-ink-muted'}`}>
                      {chip === ALL ? servicesData.length : countByCategory[chip] || 0}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {filteredServices.length === 0 ? (
            <div className="mt-8 rounded-card border border-dashed border-line bg-white px-6 py-14 text-center">
              <p className="font-display text-lg font-semibold">No service matches “{searchQuery}”.</p>
              <p className="mt-1 text-sm text-ink-soft">Try another word, or tell us what you need and we will quote it.</p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setActiveCategory(ALL);
                }}
                className="btn-outline mt-6 !py-2.5"
              >
                <X className="h-4 w-4" aria-hidden="true" />
                Clear search
              </button>
            </div>
          ) : (
            <ul className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {visibleServices.map((service) => (
                <li key={service.id}>
                  <button
                    type="button"
                    onClick={() => onSelectService(service)}
                    className="group flex h-full w-full flex-col rounded-card border border-line bg-white p-6 text-left transition duration-300 hover:-translate-y-1 hover:border-ink/20 hover:shadow-lift"
                  >
                    <span className="flex items-center justify-between gap-3">
                      <span className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted">
                        {service.category}
                      </span>
                      <span className="rounded-full bg-accent-soft px-2.5 py-1 text-[11px] font-semibold text-accent-dark">
                        {service.badge}
                      </span>
                    </span>
                    <span className="mt-4 block font-display text-lg font-bold leading-snug text-ink">
                      {service.title}
                    </span>
                    <span className="mt-2 line-clamp-2 text-sm leading-relaxed text-ink-soft">{service.shortDesc}</span>
                    <span className="mt-4 flex flex-wrap gap-1.5">
                      {service.materials.slice(0, 3).map((material) => (
                        <span key={material} className="rounded-md bg-sand px-2 py-1 text-[11px] font-medium text-ink-soft">
                          {material}
                        </span>
                      ))}
                    </span>
                    <span className="mt-auto flex items-end justify-between gap-4 pt-6">
                      <span>
                        <span className="block text-[11px] uppercase tracking-wider text-ink-muted">Starting rate</span>
                        <span className="font-display text-lg font-bold text-ink">
                          ₹{service.estimatedRatePerSqFt.toLocaleString('en-IN')}
                          <span className="ml-1 text-xs font-medium text-ink-muted">/ sq.ft approx</span>
                        </span>
                      </span>
                      <span className="inline-flex items-center gap-1 text-sm font-semibold text-ink transition-colors group-hover:text-accent">
                        Details
                        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                      </span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}

          {isUnfiltered && !showAll && filteredServices.length > PREVIEW_COUNT && (
            <div className="mt-10 flex justify-center">
              <button type="button" onClick={() => setShowAll(true)} className="btn-outline">
                Show all {filteredServices.length} services
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
