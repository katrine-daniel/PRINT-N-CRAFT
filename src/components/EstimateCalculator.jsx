import React, { useState, useEffect } from 'react';
import { servicesData } from '../data/servicesData';
import { whatsappHref } from '../data/contactData';
import { Reveal, SectionHeader, WhatsAppIcon } from './ui';

export default function EstimateCalculator({ preselectedServiceId }) {
  const [selectedServiceId, setSelectedServiceId] = useState(preselectedServiceId || servicesData[0].id);
  const [width, setWidth] = useState('4');
  const [height, setHeight] = useState('3');
  const [quantity, setQuantity] = useState(1);
  const [includeLed, setIncludeLed] = useState(false);
  const [includeInstallation, setIncludeInstallation] = useState(false);

  useEffect(() => {
    if (preselectedServiceId) {
      setSelectedServiceId(preselectedServiceId);
    }
  }, [preselectedServiceId]);

  const currentService = (servicesData || []).find(s => s && s.id === selectedServiceId) || (servicesData && servicesData[0]) || { title: 'General Service', estimatedRatePerSqFt: 100, id: 'general' };

  const numWidth = parseFloat(width) || 0;
  const numHeight = parseFloat(height) || 0;
  const totalSqFt = Math.max(0, numWidth * numHeight * quantity);
  const baseRate = currentService.estimatedRatePerSqFt || 100;
  
  let addOnRate = 0;
  if (includeLed && !['led-sign-board', 'neon-signages', 'gsb-sign-board'].includes(currentService.id)) {
    addOnRate += 45;
  }
  if (includeInstallation) {
    addOnRate += 25;
  }

  const minEstimatedCost = Math.round(totalSqFt * (baseRate + addOnRate) * 0.95);
  const maxEstimatedCost = Math.round(totalSqFt * (baseRate + addOnRate) * 1.15);

  const generateWhatsappUrl = () => {
    const text = `Hi Print N Craft! I calculated a project estimate on your website:
- *Service*: ${currentService.title}
- *Dimensions*: ${numWidth} ft x ${numHeight} ft (${totalSqFt} sq. ft. total)
- *Quantity*: ${quantity} unit(s)
- *LED Lighting*: ${includeLed ? 'Yes' : 'No'}
- *On-site Installation*: ${includeInstallation ? 'Yes' : 'No'}
- *Estimated Cost*: ₹${minEstimatedCost.toLocaleString('en-IN')} - ₹${maxEstimatedCost.toLocaleString('en-IN')}

Please share official formal quote & timeline.`;

    return whatsappHref(text);
  };

  const addOns = [
    { id: 'led', label: 'High-efficiency LED backlighting', checked: includeLed, onChange: setIncludeLed },
    { id: 'install', label: 'Gurugram / NCR on-site installation', checked: includeInstallation, onChange: setIncludeInstallation },
  ];

  return (
    <section id="calculator" className="section bg-sand">
      <div className="container-site">
        <SectionHeader
          eyebrow="Instant estimate"
          title="Know your budget in seconds"
          intro="Choose a service, enter the size and quantity, add lighting or installation, and send the estimate to us on WhatsApp for a confirmed quote."
        />

        <Reveal className="grid overflow-hidden rounded-card border border-line bg-white shadow-soft lg:grid-cols-12">
          {/* Inputs */}
          <div className="space-y-7 p-6 sm:p-10 lg:col-span-7">
            <div>
              <label htmlFor="estimate-service" className="field-label">
                1. Service
              </label>
              <select
                id="estimate-service"
                value={selectedServiceId}
                onChange={(e) => setSelectedServiceId(e.target.value)}
                className="field font-medium"
              >
                {servicesData.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.title} (₹{s.estimatedRatePerSqFt}/sq.ft)
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="estimate-width" className="field-label">
                  2. Width (ft)
                </label>
                <input
                  id="estimate-width"
                  type="number"
                  inputMode="decimal"
                  min="0"
                  max="999"
                  placeholder="0"
                  value={width}
                  onChange={(e) => setWidth(e.target.value)}
                  className="field font-semibold"
                />
              </div>
              <div>
                <label htmlFor="estimate-height" className="field-label">
                  Height (ft)
                </label>
                <input
                  id="estimate-height"
                  type="number"
                  inputMode="decimal"
                  min="0"
                  max="999"
                  placeholder="0"
                  value={height}
                  onChange={(e) => setHeight(e.target.value)}
                  className="field font-semibold"
                />
              </div>
            </div>

            <div>
              <label htmlFor="estimate-quantity" className="field-label">
                3. Quantity
              </label>
              <div className="flex items-center gap-4">
                <input
                  id="estimate-quantity"
                  type="range"
                  min="1"
                  max="50"
                  value={quantity}
                  onChange={(e) => setQuantity(parseInt(e.target.value, 10))}
                  className="h-2 flex-1 cursor-pointer accent-[#F47738]"
                />
                <output
                  htmlFor="estimate-quantity"
                  className="w-14 rounded-xl border border-line bg-paper py-2 text-center font-display font-bold"
                >
                  {quantity}
                </output>
              </div>
            </div>

            <fieldset>
              <legend className="field-label">4. Optional add-ons</legend>
              <div className="grid gap-3 sm:grid-cols-2">
                {addOns.map((addOn) => (
                  <label
                    key={addOn.id}
                    className={`flex cursor-pointer items-center justify-between gap-3 rounded-xl border px-4 py-3.5 text-sm transition ${
                      addOn.checked ? 'border-accent bg-accent-soft/60 text-ink' : 'border-line text-ink-soft hover:border-ink/30'
                    }`}
                  >
                    <span className="font-medium">{addOn.label}</span>
                    <input
                      type="checkbox"
                      checked={addOn.checked}
                      onChange={(e) => addOn.onChange(e.target.checked)}
                      className="h-4 w-4 shrink-0 accent-[#F47738]"
                    />
                  </label>
                ))}
              </div>
            </fieldset>
          </div>

          {/* Result */}
          <div className="flex flex-col justify-between bg-ink p-6 text-white sm:p-10 lg:col-span-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/50">Estimated budget</p>
              <p className="mt-2 text-sm text-white/70">{currentService.title}</p>
              <p className="mt-6 break-words font-display text-4xl font-extrabold leading-tight sm:text-5xl" aria-live="polite">
                ₹{minEstimatedCost.toLocaleString('en-IN')}
              </p>
              <p className="mt-1 break-words font-display text-xl font-bold text-accent sm:text-2xl">
                to ₹{maxEstimatedCost.toLocaleString('en-IN')}
              </p>
              <p className="mt-6 border-t border-white/10 pt-5 text-sm text-white/60">
                Based on {totalSqFt} sq.ft at ₹{baseRate}/sq.ft standard rate.
              </p>
            </div>

            <div className="mt-8">
              <a
                href={generateWhatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary w-full"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Send estimate on WhatsApp
              </a>
              <p className="mt-3 text-center text-xs text-white/45">
                Final quote is confirmed after we review your artwork.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
