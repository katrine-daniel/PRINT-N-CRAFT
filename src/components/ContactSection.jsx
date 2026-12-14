import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Clock, Mail, MapPin, Phone, Send } from 'lucide-react';
import { servicesData } from '../data/servicesData';
import { contact, telHref, mailtoHref, whatsappHref } from '../data/contactData';
import { address } from '../data/siteData';
import { Reveal, WhatsAppIcon } from './ui';

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: servicesData[0]?.title || 'LED Sign Board / 3D ACP Board',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const text = `Hi Print N Craft! New Project Inquiry:
- *Name*: ${formData.name}
- *Phone*: ${formData.phone}
- *Email*: ${formData.email || 'N/A'}
- *Required Service*: ${formData.service}
- *Details / Dimensions*: ${formData.message}`;

    const whatsappUrl = whatsappHref(text);
    window.open(whatsappUrl, '_blank');

    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', phone: '', email: '', service: servicesData[0]?.title || 'LED Sign Board / 3D ACP Board', message: '' });
    }, 5000);
  };

  const phones = [
    { label: 'Primary sales line', value: contact.primaryPhone },
    { label: 'Secondary line', value: contact.secondaryPhone },
    { label: 'Support line', value: contact.tertiaryPhone },
  ];

  const update = (field) => (e) => setFormData({ ...formData, [field]: e.target.value });

  return (
    <section id="contact" className="section">
      <div className="container-site">
        {/* Closing call to action */}
        <Reveal className="relative overflow-hidden rounded-[1.75rem] bg-accent px-6 py-12 text-white sm:px-12 sm:py-16 lg:px-16">
          <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-white/10" aria-hidden="true" />
          <div className="absolute -bottom-32 right-32 h-72 w-72 rounded-full bg-white/[0.07]" aria-hidden="true" />
          <div className="relative grid items-end gap-8 lg:grid-cols-[1.4fr_1fr]">
            <div>
              <h2 className="text-3xl font-extrabold leading-tight text-white sm:text-4xl lg:text-5xl">
                Have something in mind? Let&apos;s make it real.
              </h2>
              <p className="mt-4 max-w-xl text-base text-white/85 sm:text-lg">
                Share your idea, size and quantity. Our team replies within 30 minutes during working hours.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
              <a
                href={whatsappHref('Hi Print N Craft, I would like to discuss a printing / signage requirement.')}
                target="_blank"
                rel="noopener noreferrer"
                className="btn bg-white text-ink hover:-translate-y-0.5 hover:bg-paper"
              >
                <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
                Chat on WhatsApp
              </a>
              <a href={telHref(contact.primaryPhone)} className="btn border border-white/40 text-white hover:-translate-y-0.5 hover:bg-white/10">
                <Phone className="h-4 w-4" aria-hidden="true" />
                {contact.primaryPhone}
              </a>
            </div>
          </div>
        </Reveal>

        <div className="mt-16 grid gap-10 lg:mt-20 lg:grid-cols-12 lg:gap-14">
          {/* Contact details */}
          <Reveal className="lg:col-span-5">
            <span className="eyebrow">Get in touch</span>
            <h2 className="mt-4 text-3xl font-bold leading-[1.15] sm:text-4xl">Let&apos;s bring your brand to life</h2>
            <p className="mt-4 text-base leading-relaxed text-ink-soft">
              Visit our workshop in Gurugram or talk to our team directly.
            </p>

            <ul className="mt-8 divide-y divide-line border-y border-line">
              {phones.map((phone) => (
                <li key={phone.label}>
                  <a href={telHref(phone.value)} className="group flex items-center justify-between gap-4 py-4">
                    <span>
                      <span className="block text-xs uppercase tracking-wider text-ink-muted">{phone.label}</span>
                      <span className="font-display text-lg font-bold text-ink">{phone.value}</span>
                    </span>
                    <Phone className="h-4 w-4 text-ink-muted transition-colors group-hover:text-accent" aria-hidden="true" />
                  </a>
                </li>
              ))}
              <li>
                <a href={mailtoHref(contact.email)} className="group flex items-center justify-between gap-4 py-4">
                  <span className="min-w-0">
                    <span className="block text-xs uppercase tracking-wider text-ink-muted">Email</span>
                    <span className="block truncate font-display text-lg font-bold text-ink">{contact.email}</span>
                  </span>
                  <Mail className="h-4 w-4 shrink-0 text-ink-muted transition-colors group-hover:text-accent" aria-hidden="true" />
                </a>
              </li>
            </ul>

            <div className="mt-8 space-y-3 text-sm text-ink-soft">
              <p className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <span>
                  <span className="font-semibold text-ink">Workshop &amp; retail unit:</span> {address.line1}, {address.line2}, India.
                </span>
              </p>
              <p className="flex items-center gap-3">
                <Clock className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                Open {address.hours}
              </p>
              <a
                href={address.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 pl-7 font-semibold text-ink hover:text-accent"
              >
                Open in Google Maps
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </Reveal>

          {/* Enquiry form */}
          <Reveal delay={100} className="lg:col-span-7">
            <div className="rounded-card border border-line bg-white p-6 shadow-soft sm:p-10">
              <h3 className="text-2xl font-bold">Send us a project enquiry</h3>
              <p className="mt-2 text-sm text-ink-soft">
                Fill in your requirements. The form opens WhatsApp with your details filled in, ready to send.
              </p>

              {submitted ? (
                <div className="mt-8 rounded-2xl bg-accent-soft/60 p-8 text-center" role="status">
                  <CheckCircle2 className="mx-auto h-10 w-10 text-accent" aria-hidden="true" />
                  <h4 className="mt-3 text-lg font-bold">Enquiry ready in WhatsApp</h4>
                  <p className="mt-1 text-sm text-ink-soft">
                    Thank you, {formData.name || 'valued customer'}. Send the message in WhatsApp and our team will call you shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="enquiry-name" className="field-label">Your name *</label>
                      <input id="enquiry-name" type="text" required autoComplete="name" value={formData.name} onChange={update('name')} className="field" />
                    </div>
                    <div>
                      <label htmlFor="enquiry-phone" className="field-label">Phone number *</label>
                      <input id="enquiry-phone" type="tel" required autoComplete="tel" value={formData.phone} onChange={update('phone')} className="field" />
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="enquiry-email" className="field-label">Email address</label>
                      <input id="enquiry-email" type="email" autoComplete="email" value={formData.email} onChange={update('email')} className="field" />
                    </div>
                    <div>
                      <label htmlFor="enquiry-service" className="field-label">Required service</label>
                      <select id="enquiry-service" value={formData.service} onChange={update('service')} className="field">
                        {servicesData.map((svc) => (
                          <option key={svc.id} value={svc.title}>{svc.title}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="enquiry-message" className="field-label">Project details / dimensions / quantity *</label>
                    <textarea id="enquiry-message" rows="4" required value={formData.message} onChange={update('message')} className="field resize-y" />
                  </div>

                  <button type="submit" className="btn-dark w-full sm:w-auto">
                    <Send className="h-4 w-4" aria-hidden="true" />
                    Submit project enquiry
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
