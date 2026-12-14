// Contact details used across the site. Change a number or address here and
// every call button, WhatsApp link and footer entry picks it up.
export const contact = {
  primaryPhone: '+91 8826239697',
  secondaryPhone: '+91 7703967979',
  tertiaryPhone: '+91 9654737317',
  email: 'printncraft1@gmail.com',
  // WhatsApp numbers in international format without "+" or spaces.
  whatsapp: '918826239697',
  rateCardWhatsapp: '917703967979',
};

/** `tel:` link for a display number such as "+91 8826239697". */
export const telHref = (phone) => `tel:${phone.replace(/\s/g, '')}`;

/** `mailto:` link for an email address. */
export const mailtoHref = (email) => `mailto:${email}`;

/** WhatsApp chat link, optionally with a pre-filled message. */
export const whatsappHref = (text, number = contact.whatsapp) =>
  `https://wa.me/${number}${text ? `?text=${encodeURIComponent(text)}` : ''}`;
