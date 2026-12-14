import React from 'react';
import { ArrowRight } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { getAssetUrl } from '../utils/assetHelper';
import { Reveal, SectionHeader } from './ui';

// Grid placement per position, so the gallery reads as a composed layout rather than equal tiles.
const layout = [
  'md:col-span-2 lg:col-span-2 lg:row-span-2',
  'lg:col-span-2',
  '',
  '',
  'lg:col-span-2',
  'md:col-span-2 lg:col-span-2',
];

export default function PortfolioGallery() {
  return (
    <section id="work" className="section bg-sand">
      <div className="container-site">
        <SectionHeader
          eyebrow="Our work"
          title="Made in our workshop, installed across NCR"
          intro="A selection of signage, facades, interiors and gifting we have produced for cafés, retail stores, offices and hotels."
          action={
            <a href="#contact" className="btn-outline shrink-0 self-start md:self-auto">
              Start your project
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          }
        />

        <div className="grid gap-4 sm:gap-5 md:auto-rows-[15rem] md:grid-cols-2 lg:auto-rows-[16rem] lg:grid-cols-4">
          {portfolioData.map((project, index) => (
            <Reveal
              key={project.id}
              as="figure"
              delay={(index % 3) * 80}
              className={`group relative overflow-hidden rounded-card bg-ink ${layout[index] || ''}`}
            >
              <img
                src={getAssetUrl(project.image)}
                alt={project.client ? `${project.title} for ${project.client}` : project.title}
                loading="lazy"
                className="img-zoom aspect-[4/3] h-full w-full object-cover md:aspect-auto"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" aria-hidden="true" />
              <figcaption className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                <span className="inline-block rounded-full bg-white/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white backdrop-blur-sm">
                  {project.category}
                </span>
                <span className="mt-3 block font-display text-lg font-bold leading-snug text-white sm:text-xl">
                  {project.title}
                </span>
                <span className="mt-1 block text-sm text-white/70">{project.client}</span>
                <span className="mt-3 flex flex-wrap gap-1.5 transition duration-300 lg:translate-y-2 lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100">
                  {project.tags.map((tag) => (
                    <span key={tag} className="rounded-md bg-black/35 px-2 py-0.5 text-[11px] text-white/85">
                      {tag}
                    </span>
                  ))}
                </span>
              </figcaption>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
