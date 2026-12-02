import { site } from '@data/site';

/** Organisation record. Factual only: no ratings, reviews or awards. */
export const organisation = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': `${site.url}/#organisation`,
  name: site.name,
  legalName: site.company.legalName,
  url: site.url,
  description: site.description,
  foundingDate: site.company.incorporated,
  identifier: {
    '@type': 'PropertyValue',
    propertyID: 'Companies House company number',
    value: site.company.number,
  },
  // Town and county only: no street address or postcode is published.
  address: {
    '@type': 'PostalAddress',
    addressLocality: site.location.locality,
    addressRegion: site.location.region,
    addressCountry: site.location.country,
  },
  email: site.email,
  telephone: site.phone.e164,
  // Links the site to the public register, so the company can be verified.
  sameAs: [site.company.url],
  founder: {
    '@type': 'Person',
    name: site.founder.name,
    jobTitle: site.founder.jobTitle,
  },
};

export const website = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${site.url}/#website`,
  name: site.name,
  url: site.url,
  publisher: { '@id': `${site.url}/#organisation` },
};
