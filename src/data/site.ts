/** Company facts used across the site. Change once, update everywhere. */
export const site = {
  name: 'SGLA Ltd',
  url: 'https://sgla.co.uk',
  title: 'SGLA Ltd | Acquiring an established UK services business',
  description:
    'SGLA Ltd is the company through which Francois Pretorius is acquiring an established UK B2B services business in building services or compliance, to run personally for the long term.',
  /** Short line used on the OG image alt text and the web manifest. */
  tagline: 'Acquiring an established UK services business',
  email: 'francois@sgla.co.uk',
  phone: {
    display: '07727 995887',
    /** E.164, used for tel: links and structured data. */
    e164: '+447727995887',
  },
  /** Town-level only. No street address is published anywhere on the site. */
  location: {
    locality: 'Bury St Edmunds',
    region: 'Suffolk',
    country: 'GB',
  },
  company: {
    legalName: 'SGLA LTD',
    number: '16758759',
    incorporated: '2025-10-02',
    jurisdiction: 'England and Wales',
    url: 'https://find-and-update.company-information.service.gov.uk/company/16758759',
    /**
     * Registered office shown in the footer as "Registered office: …".
     * Leave empty to show nothing. Set it (for example to a virtual office
     * address) and the footer line appears on every page.
     */
    registeredOffice: '',
  },
  founder: {
    name: 'Francois Pretorius',
    jobTitle: 'Managing Director',
  },
} as const;
