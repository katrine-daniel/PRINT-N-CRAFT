import React, { useEffect } from 'react';
import { ArrowRight, CheckCircle2, Phone, X } from 'lucide-react';
import { getAssetUrl } from '../utils/assetHelper';
import { contact, telHref, whatsappHref } from '../data/contactData';
import { WhatsAppIcon } from './ui';

export default function ServiceModal({ service, onClose, onOpenEstimate }) {
  // Close with the Escape key, and stop the page behind from scrolling, while the modal is open.
  useEffect(() => {
    if (!service) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [service, onClose]);

  if (!service) return null;

  const whatsappMsg = `Hi Print N Craft, I am interested in your service: *${service.title}*. Please provide detailed quotation and lead time.`;

  return (
    <div
      className="fixed inset-0 z-[60] flex items-end justify-center bg-ink/60 backdrop-blur-sm sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={service.title}
      onClick={(event) => {
        // A click on the dimmed backdrop (not inside the card) closes the modal.
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="modal-panel relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-t-[1.75rem] bg-paper shadow-lift sm:rounded-[1.75rem]">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-ink shadow-soft transition hover:bg-white"
        >
          <X className="h-5 w-5" />
        </button>

        {service.image && (
          <img
            src={getAssetUrl(service.image)}
            alt=""
            width="1024"
            height="1024"
            className="aspect-[16/8] w-full object-cover"
          />
        )}

        <div className="p-6 sm:p-10">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-ink-muted">{service.category}</span>
            <span className="rounded-full bg-accent-soft px-2.5 py-1 text-[11px] font-semibold text-accent-dark">
              {service.badge}
            </span>
          </div>
          <h3 className="mt-3 text-2xl font-extrabold leading-tight sm:text-3xl">{service.title}</h3>
          <p className="mt-2 text-base text-ink-soft">{service.tagline}</p>

          <p className="mt-6 text-[15px] leading-relaxed text-ink">{service.fullDesc}</p>

          <div className="mt-8 grid gap-8 sm:grid-cols-2">
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-ink-muted">Key highlights</h4>
              <ul className="mt-4 space-y-3">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5 text-sm text-ink">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-ink-muted">Materials &amp; substrates</h4>
              <ul className="mt-4 flex flex-wrap gap-2">
                {service.materials.map((material) => (
                  <li key={material} className="rounded-lg border border-line bg-white px-3 py-1.5 text-sm text-ink">
                    {material}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-4 rounded-2xl bg-sand p-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs uppercase tracking-wider text-ink-muted">Estimated standard rate</p>
              <p className="font-display text-2xl font-extrabold">
                ₹{service.estimatedRatePerSqFt.toLocaleString('en-IN')}
                <span className="ml-1 text-sm font-medium text-ink-muted">/ sq.ft approx</span>
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenEstimate(service.id);
              }}
              className="btn-outline !py-3"
            >
              Calculate total cost
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a href={whatsappHref(whatsappMsg)} target="_blank" rel="noopener noreferrer" className="btn-primary flex-1">
              <WhatsAppIcon className="h-4 w-4" />
              Enquire on WhatsApp
            </a>
            <a href={telHref(contact.primaryPhone)} className="btn-outline">
              <Phone className="h-4 w-4 text-accent" aria-hidden="true" />
              Call {contact.primaryPhone}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
