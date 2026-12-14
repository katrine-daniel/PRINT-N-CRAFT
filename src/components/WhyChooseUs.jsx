import React from 'react';
import { BadgeIndianRupee, CloudSun, Cpu, Factory, Ruler, Timer } from 'lucide-react';
import { strengths } from '../data/siteData';
import { Reveal, SectionHeader } from './ui';

const icons = { BadgeIndianRupee, CloudSun, Cpu, Factory, Ruler, Timer };

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="section bg-ink text-white">
      <div className="container-site">
        <SectionHeader
          dark
          eyebrow="Why Print N Craft"
          title="One workshop. Every step. No surprises."
          intro="Because we own the machines and do the work ourselves, we can promise quality, timelines and prices that brokers cannot."
        />

        <ol className="grid overflow-hidden rounded-card border-l border-t border-white/10 sm:grid-cols-2 lg:grid-cols-3">
          {strengths.map((item, index) => {
            const Icon = icons[item.icon] || Factory;
            return (
              <Reveal as="li" key={item.title} delay={(index % 3) * 90} className="group border-b border-r border-white/10 p-7 sm:p-8">
                <div className="flex items-center justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/[0.06] text-accent transition-colors duration-300 group-hover:bg-accent group-hover:text-white">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <span className="font-display text-sm font-semibold text-white/30">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>
                <h3 className="mt-6 text-xl font-bold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/65">{item.desc}</p>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
