import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getHubBySlug, getAllHubSlugs } from '@/lib/hub-data';
import { runQuery } from '@/lib/firestore';
import HubClient from '@/components/HubClient';

export const revalidate = 86400;

export function generateStaticParams() {
  return getAllHubSlugs().map((hub) => ({ hub }));
}

export async function generateMetadata({ params }) {
  const { hub } = await params;
  const data = getHubBySlug(hub);
  if (!data) return {};

  return {
    title: { absolute: data.metaTitle },
    description: data.metaDescription,
    alternates: { canonical: `https://sateri.do/servicios/${hub}` },
    openGraph: {
      title: data.metaTitle,
      description: data.metaDescription,
      url: `https://sateri.do/servicios/${hub}`,
      type: 'website',
      images: [{ url: data.imageUrl, width: 1200, height: 630, alt: data.title }],
    },
  };
}

export default async function HubPage({ params }) {
  const { hub } = await params;
  const hubData = getHubBySlug(hub);
  if (!hubData) notFound();

  // Fetch sector-specific pages for this category from Firestore
  let sectorPages = [];
  try {
    const allPages = await runQuery('pages', [
      { field: 'status', value: 'published' },
      { field: 'serviceCategory', value: hubData.category },
    ]);
    // Deduplicate by sector (pick one page per sector)
    const seen = new Set();
    sectorPages = allPages
      .map((p) => {
        const parts = (p.h1 || '').split(' en ');
        const sector = parts.length > 1 ? parts[parts.length - 1] : null;
        return { slug: p.id, h1: p.h1, sector };
      })
      .filter((p) => {
        if (!p.sector || seen.has(p.sector)) return false;
        seen.add(p.sector);
        return true;
      })
      .sort((a, b) => a.sector.localeCompare(b.sector));
  } catch {
    sectorPages = [];
  }

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: hubData.title,
    description: hubData.metaDescription,
    provider: {
      '@type': 'LocalBusiness',
      '@id': 'https://sateri.do/#organization',
      name: 'SATERI',
      url: 'https://sateri.do',
      telephone: '+1-849-220-4375',
    },
    areaServed: {
      '@type': 'City',
      name: 'Santiago de los Caballeros',
      containedInPlace: { '@type': 'Country', name: 'República Dominicana' },
    },
    serviceType: hubData.category,
    url: `https://sateri.do/servicios/${hub}`,
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: `Servicios de ${hubData.category}`,
      itemListElement: hubData.services.map((s) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: s.name, description: s.desc },
      })),
    },
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'SATERI', item: 'https://sateri.do' },
      { '@type': 'ListItem', position: 2, name: hubData.category, item: `https://sateri.do/servicios/${hub}` },
    ],
  };

  const faqSchema = hubData.faqs.length > 0 ? {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: hubData.faqs.map(({ q, a }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  } : null;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      {faqSchema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />}
      <HubClient hubData={hubData} sectorPages={sectorPages} />
    </>
  );
}
