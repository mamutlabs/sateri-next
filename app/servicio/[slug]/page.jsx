import { notFound } from 'next/navigation';
import { getDocument, runQuery } from '@/lib/firestore';
import { getEnrichmentContent } from '@/lib/content-enrichment';
import { getOgImage } from '@/lib/og-images';
import { getAllHubs } from '@/lib/hub-data';
import { getSantiagoPage, getAllSantiagoSlugs } from '@/lib/santiago-pages';
import { getServicioNuevo, getAllServiciosNuevosSlugs } from '@/lib/servicios-nuevos';
import { quitar24HorasDoc } from '@/lib/sin-24-horas';
import SEOPageClient from '@/components/SEOPageClient';

export const revalidate = 86400;

const FAQ_BY_CATEGORY = {
  'Climatización': [
    { q: '¿Cuánto tarda la reparación de un aire acondicionado?', a: 'La mayoría de las reparaciones se completan el mismo día de la visita, en 1–3 horas dependiendo del diagnóstico.' },
    { q: '¿Ofrecen garantía en las reparaciones de aire acondicionado?', a: 'Sí, todas nuestras reparaciones incluyen garantía por escrito sobre la mano de obra y los repuestos utilizados.' },
    { q: '¿Atienden el mismo día en Santiago?', a: 'Sí, disponemos de técnicos para atención el mismo día en los principales sectores de Santiago de los Caballeros.' },
  ],
  'Plomería': [
    { q: '¿Atienden emergencias de plomería el mismo día?', a: 'Sí, atendemos emergencias de plomería el mismo día en Santiago. Contáctenos por WhatsApp para asignación inmediata.' },
    { q: '¿Trabajan los sábados?', a: 'Sí, atendemos sábados de 9am a 2pm. Fuera de horario puede escribirnos por WhatsApp y le respondemos al iniciar la jornada.' },
    { q: '¿Cuál es el proceso para contratar el servicio?', a: 'Complete el formulario o contáctenos por WhatsApp, le asignamos un técnico certificado y le confirmamos la hora de llegada.' },
  ],
  'Electricidad': [
    { q: '¿Los técnicos eléctricos están certificados?', a: 'Sí, todos nuestros técnicos eléctricos están certificados y pasan por un proceso de auditoría antes de ser asignados.' },
    { q: '¿Atienden fallos eléctricos de emergencia?', a: 'Sí, atendemos fallos eléctricos el mismo día en Santiago de los Caballeros durante horario laboral.' },
    { q: '¿Cuánto tarda un diagnóstico eléctrico?', a: 'Un diagnóstico eléctrico residencial generalmente toma entre 30 minutos y 2 horas según la complejidad del caso.' },
  ],
  'Línea Blanca': [
    { q: '¿Reparan todas las marcas de electrodomésticos?', a: 'Sí, nuestros técnicos están capacitados para reparar las principales marcas disponibles en el mercado dominicano.' },
    { q: '¿Tienen repuestos disponibles el mismo día?', a: 'Contamos con stock de repuestos para las marcas y modelos más comunes. En casos especiales gestionamos el repuesto rápidamente.' },
    { q: '¿Ofrecen garantía en reparaciones de electrodomésticos?', a: 'Sí, todas las reparaciones incluyen garantía por escrito sobre la mano de obra y los repuestos utilizados.' },
  ],
  'Lavandería': [
    { q: '¿Cuándo recogen y entregan la ropa?', a: 'Recogemos y entregamos en su hogar. El tiempo de entrega estándar es de 24–48 horas según el volumen.' },
    { q: '¿Cómo se cobra el servicio de lavandería?', a: 'El servicio se cobra por libra de ropa. Contáctenos para conocer las tarifas actuales en su sector.' },
    { q: '¿Recogen en todos los sectores de Santiago?', a: 'Sí, cubrimos los principales sectores de Santiago de los Caballeros. Indique su dirección en el formulario.' },
  ],
  'Limpieza': [
    { q: '¿Qué incluye el servicio de limpieza del hogar?', a: 'El servicio incluye limpieza profunda de habitaciones, baños, cocina, pisos y superficies. Detalle sus necesidades al solicitar.' },
    { q: '¿Los técnicos traen sus propios materiales de limpieza?', a: 'Sí, nuestro equipo llega con todos los materiales y equipos necesarios para realizar el servicio.' },
    { q: '¿Se puede programar limpieza recurrente?', a: 'Sí, ofrecemos planes de limpieza semanal, quincenal o mensual con tarifa preferencial por frecuencia.' },
  ],
  'Seguridad': [
    { q: '¿Qué sistemas de seguridad instalan?', a: 'Instalamos cámaras de videovigilancia, sistemas de alarma y controles de acceso para residencias y negocios en Santiago.' },
    { q: '¿Cuánto tarda la instalación de cámaras de seguridad?', a: 'Una instalación residencial estándar de 4–8 cámaras se completa en un día de trabajo.' },
    { q: '¿El sistema incluye acceso remoto desde el teléfono?', a: 'Sí, los sistemas que instalamos incluyen configuración de acceso remoto desde smartphone para monitoreo en tiempo real.' },
  ],
};

/**
 * Orden de búsqueda de una página (un solo camino para metadata y contenido):
 * 1. Servicios nuevos (lib/servicios-nuevos.js): tienen prioridad, también
 *    sobre una página vieja con la misma URL (pulido-de-pisos-en-santiago).
 * 2. Firestore.
 * 3. Páginas de Santiago (lib/santiago-pages.js).
 */
async function getPageData(slug) {
  const nuevo = getServicioNuevo(slug);
  if (nuevo) return nuevo;
  const firestoreDoc = await getDocument('pages', slug);
  // Las páginas de Firestore dicen "24 Horas" y SATERI no da servicio 24h.
  if (firestoreDoc) return quitar24HorasDoc(firestoreDoc);
  return getSantiagoPage(slug);
}

export async function generateStaticParams() {
  let firestoreSlugs = [];
  try {
    const pages = await runQuery('pages', [{ field: 'status', value: 'published' }]);
    firestoreSlugs = pages.map(p => p.id);
  } catch {
    firestoreSlugs = [];
  }
  // Set: cada slug una sola vez aunque esté en varias fuentes.
  const slugs = new Set([...getAllServiciosNuevosSlugs(), ...firestoreSlugs, ...getAllSantiagoSlugs()]);
  return [...slugs].map(slug => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  try {
    const data = await getPageData(slug);
    if (!data) return {};
    const publishedTime = data._createTime || null;
    const modifiedTime = data._updateTime || null;
    const ogImage = data.neutral
      ? `https://sateri.do${data.imageUrl}`
      : getOgImage(slug, data.imageUrl || '/assets/icon-512.png');

    return {
      title: { absolute: data.metaTitle },
      description: data.metaDescription,
      alternates: { canonical: `https://sateri.do/servicio/${slug}` },
      openGraph: {
        title: data.metaTitle,
        description: data.metaDescription,
        url: `https://sateri.do/servicio/${slug}`,
        type: 'article',
        ...(publishedTime && { publishedTime }),
        ...(modifiedTime && { modifiedTime }),
        images: [{
          url: ogImage,
          width: data.neutral ? 1600 : 1200,
          height: data.neutral ? 900 : 630,
          alt: data.imageAlt || data.h1,
        }],
      },
    };
  } catch {
    return {};
  }
}

export default async function SEOPage({ params }) {
  const { slug } = await params;
  const seoData = await getPageData(slug);
  if (!seoData) notFound();

  const location = seoData.neutral ? 'Santiago de los Caballeros' : (seoData.h1.split(' en ')[1] ?? 'Santiago de los Caballeros');
  const serviceName = seoData.neutral ? seoData.nombre : seoData.h1.split(' en ')[0];
  const baseFaqs = seoData.neutral
    ? seoData.faqs
    : (FAQ_BY_CATEGORY[seoData.serviceCategory] ?? FAQ_BY_CATEGORY['Climatización']);
  const faqs = [
    ...baseFaqs,
    seoData.neutral
      ? {
          q: `¿Cuánto cuesta ${serviceName.toLowerCase()} en Santiago?`,
          a: 'Depende de lo que necesite y del lugar. La evaluación es gratis: vamos, revisamos y le enviamos la cotización antes de empezar.',
        }
      : {
          q: `¿Cuánto cuesta ${serviceName.toLowerCase()} en ${location}?`,
          a: `El costo varía según el diagnóstico específico del equipo o instalación. En SATERI ofrecemos evaluación gratuita antes de iniciar cualquier trabajo en ${location}. Contáctenos para recibir un presupuesto sin compromiso.`,
        },
  ];
  // Los servicios nuevos traen su propio texto; no se mezclan con las plantillas viejas.
  const enrichmentContent = seoData.neutral ? [] : getEnrichmentContent(slug, seoData.content || '');

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: seoData.h1,
    description: seoData.metaDescription,
    provider: {
      '@type': 'LocalBusiness',
      name: 'SATERI',
      url: 'https://sateri.do',
      telephone: '+1-849-220-4375',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Santiago de los Caballeros',
        addressRegion: 'Santiago',
        addressCountry: 'DO',
      },
    },
    areaServed: { '@type': 'City', name: location },
    serviceType: seoData.serviceCategory,
    ...(seoData.neutral && { image: `https://sateri.do${seoData.imageUrl}` }),
    url: `https://sateri.do/servicio/${slug}`,
  };

  const speakableSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    url: `https://sateri.do/servicio/${slug}`,
    speakable: {
      '@type': 'SpeakableSpecification',
      cssSelector: ['h1', 'h2', 'section p'],
    },
  };

  const hubMatch = seoData.hubSlug
    ? getAllHubs().find(h => h.slug === seoData.hubSlug)
    : getAllHubs().find(h => h.category === seoData.serviceCategory);
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'SATERI', item: 'https://sateri.do' },
      ...(hubMatch ? [{ '@type': 'ListItem', position: 2, name: hubMatch.category, item: `https://sateri.do/servicios/${hubMatch.slug}` }] : []),
      { '@type': 'ListItem', position: hubMatch ? 3 : 2, name: seoData.h1, item: `https://sateri.do/servicio/${slug}` },
    ],
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(({ q, a }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema) }} />
      <SEOPageClient seoData={seoData} faqs={faqs} enrichmentContent={enrichmentContent} />
    </>
  );
}
