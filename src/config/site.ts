/**
 * Central configuration for SickDevs NG Tech Hub.
 * Change contact details, WhatsApp number and social links here only.
 */

export const site = {
  name: "SickDevs NG Tech Hub",
  shortName: "Tech Hub",
  parentBrand: "SickDevs NG",
  url: "https://hub.sickdevs.ng",
  tagline: "Learn Skills. Build Solutions. Create Opportunities.",
  description:
    "Practical technology training designed to help students, professionals, entrepreneurs and aspiring digital professionals build skills they can actually use.",
  /** WhatsApp number in international format, digits only. */
  whatsappNumber: "2347076131925",
  phoneDisplay: "+234 707 613 1925",
  phoneHref: "tel:+2347076131925",
  email: "hub@sickdevs.ng",
  emailAlt: "sickdevsng@gmail.com",
  location: "SickDevs Tech Hub, Jos, Plateau State, Nigeria",
  mapsEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3797.75208058162!2d8.892635499999999!3d9.8648814!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1053750f7e3f21a7%3A0xe05caf6c77a05220!2sSickDevs%20Tech%20Hub!5e1!3m2!1sen!2sng!4v1786972577849!5m2!1sen!2sng",
  businessHours: [
    { days: "Monday – Friday", hours: "9:00am – 6:00pm" },
    { days: "Saturday", hours: "10:00am – 4:00pm" },
    { days: "Sunday", hours: "Closed" },
  ],
  socials: [
    { label: "Facebook", href: "https://facebook.com/sickdevsng" },
    { label: "Instagram", href: "https://instagram.com/sickdevsng" },
    { label: "LinkedIn", href: "https://linkedin.com/company/sickdevsng" },
    { label: "X", href: "https://x.com/sickdevsng" },
  ],
} as const;

export const PLACEHOLDER = "Information coming soon";

/** Builds a WhatsApp deep link with a pre-filled message. */
export function whatsappLink(message: string): string {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function enrolMessage(programmeName: string): string {
  return `Hello SickDevs NG Tech Hub, I am interested in enrolling for ${programmeName}. I would like to know more about the training schedule, fees and enrolment process.`;
}

export function instructorMessage(programmeName?: string): string {
  return programmeName
    ? `Hello SickDevs NG Tech Hub, I would like to speak with an instructor about the ${programmeName} programme.`
    : `Hello SickDevs NG Tech Hub, I would like to speak with an instructor about your programmes.`;
}

export function eventMessage(eventTitle: string): string {
  return `Hello SickDevs NG Tech Hub, I would like to register for ${eventTitle}. Please send me the details.`;
}

export const generalWhatsapp = () =>
  whatsappLink(
    "Hello SickDevs NG Tech Hub, I would like to know more about your technology training programmes.",
  );
