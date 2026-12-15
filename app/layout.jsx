import { Inter } from 'next/font/google';
import Script from 'next/script';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppFlotante from '@/components/WhatsAppFlotante';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata = {
  metadataBase: new URL('https://sateri.do'),
  title: { default: 'SATERI — Servicios Técnicos Premium en Santiago, RD', template: '%s | SATERI' },
  description: 'Técnicos certificados de climatización, plomería, electricidad y línea blanca en los sectores más exclusivos de Santiago de los Caballeros.',
  openGraph: {
    type: 'website',
    locale: 'es_DO',
    url: 'https://sateri.do',
    siteName: 'SATERI',
    images: [{ url: '/assets/icon-512.png', width: 1200, height: 630, alt: 'SATERI — Servicios Técnicos Premium' }],
  },
  twitter: { card: 'summary_large_image' },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <head>
        <link rel="icon" href="/assets/icon-192.png" />
        <link rel="manifest" href="/assets/manifest.json" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;0,900;1,400&family=Inter:wght@300;400;500;700&display=swap" rel="stylesheet" />
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200" rel="stylesheet" />
        <meta name="theme-color" content="#122c26" />
      </head>
      <body style={{ margin: 0, padding: 0, background: '#f4f7f6', fontFamily: 'Inter, sans-serif', color: '#1a1c1c', display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        {/* Organization Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'LocalBusiness',
              '@id': 'https://sateri.do/#organization',
              name: 'SATERI',
              alternateName: ['SATERI Santiago', 'SATERI Servicios Técnicos', 'SATERI RD'],
              url: 'https://sateri.do',
              logo: 'https://sateri.do/assets/icon-512.png',
              image: 'https://sateri.do/assets/icon-512.png',
              telephone: '+1-849-220-4375',
              address: {
                '@type': 'PostalAddress',
                addressLocality: 'Santiago de los Caballeros',
                addressRegion: 'Santiago',
                postalCode: '51000',
                addressCountry: 'DO',
              },
              geo: {
                '@type': 'GeoCoordinates',
                latitude: 19.4517,
                longitude: -70.6970,
              },
              openingHoursSpecification: [
                { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday','Tuesday','Wednesday','Thursday','Friday'], opens: '08:00', closes: '18:00' },
                { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Saturday', opens: '09:00', closes: '14:00' },
              ],
              priceRange: '$$',
              currenciesAccepted: 'DOP',
              paymentAccepted: 'Cash, Credit Card, Bank Transfer',
              areaServed: {
                '@type': 'City',
                name: 'Santiago de los Caballeros',
                containedInPlace: { '@type': 'Country', name: 'República Dominicana' },
              },
              serviceType: ['Climatización', 'Plomería', 'Electricidad', 'Línea Blanca', 'Lavandería', 'Limpieza', 'Seguridad', 'Refrigeración Comercial'],
              knowsAbout: [
                'Reparación de aires acondicionados split e inverter',
                'Instalación de aires acondicionados residenciales y comerciales',
                'Mantenimiento preventivo de climatización',
                'Reparación de tarjetas electrónicas de aire acondicionado',
                'Instalación de plomería residencial',
                'Reparación de tuberías, filtraciones y fugas de agua',
                'Destape de drenajes y desagües con máquina',
                'Instalación de bombas de agua y cisternas',
                'Diagnóstico eléctrico residencial y comercial',
                'Reparación de cortocircuitos y fallas eléctricas',
                'Instalación de paneles y breakers',
                'Cableado e instalaciones eléctricas nuevas',
                'Reparación de lavadoras, neveras, secadoras, estufas',
                'Reparación de refrigeradores inverter',
                'Reparación de lavavajillas y hornos eléctricos',
                'Instalación de cámaras de seguridad CCTV',
                'Sistemas de intercomunicación y alarmas',
                'Limpieza profunda de cocinas, muebles y colchones',
                'Pulido de pisos de mármol, granito y porcelanato',
                'Servicio de lavandería a domicilio con recogida y entrega',
                'Servicio técnico a domicilio en Santiago de los Caballeros',
                'Reparación de congeladores y cuartos fríos comerciales',
              ],
              contactPoint: [
                {
                  '@type': 'ContactPoint',
                  telephone: '+1-849-220-4375',
                  contactType: 'customer service',
                  areaServed: 'DO',
                  availableLanguage: ['Spanish'],
                  contactOption: 'TollFree',
                },
                {
                  '@type': 'ContactPoint',
                  telephone: '+1-849-220-4375',
                  contactType: 'emergencies',
                  areaServed: 'DO',
                  availableLanguage: ['Spanish'],
                  contactOption: 'HearingImpairedSupported',
                },
              ],
              sameAs: [
                'https://wa.me/18492204375',
              ],
              hasOfferCatalog: {
                '@type': 'OfferCatalog',
                name: 'Servicios Técnicos SATERI',
                itemListElement: [
                  { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Climatización — Instalación y reparación de A/C' } },
                  { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Plomería — Reparación de tuberías y filtraciones' } },
                  { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Electricidad — Diagnóstico y reparación eléctrica' } },
                  { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Línea Blanca — Reparación de electrodomésticos' } },
                  { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Seguridad — Cámaras CCTV y alarmas' } },
                ],
              },
            }),
          }}
        />
        <style>{`*{box-sizing:border-box}html,body{scrollbar-width:none}html,body{overflow-x:clip}html::-webkit-scrollbar,body::-webkit-scrollbar{display:none}main{flex:1}.gracias-desktop{display:block}.gracias-mobile{display:none}.header-nav{display:flex}.seo-hero-grid{display:grid;grid-template-columns:7fr 5fr;gap:64px;align-items:center}@media (max-width:360px){.header-logo-text{display:none!important}}@media (max-width:768px){.gracias-desktop{display:none}.gracias-mobile{display:block}.header-nav{display:none}.header-inner{padding:12px 16px!important}.header-logo-text{font-size:18px!important}.header-cta{font-size:11px!important;padding:8px 14px!important}.seo-hero-grid{grid-template-columns:1fr!important;gap:32px!important}.nuevo-incluye-grid{grid-template-columns:1fr!important;gap:32px!important}.header-llamar-texto{display:none}.seo-hero-form{display:none}.seo-mobile-form{display:block!important}.seo-mobile-cta{display:block!important}.sectors-grid{gap:40px!important}.hero-badge-text{letter-spacing:0!important;font-size:10px!important}}@keyframes spin{to{transform:rotate(360deg)}}`}</style>
        <Header />
        <main>{children}</main>
        <Footer />
        <WhatsAppFlotante />
        {/* Google Analytics */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-GK76E3WY3V"
          strategy="afterInteractive"
        />
        <Script id="gtag-init" strategy="afterInteractive">{`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-GK76E3WY3V');
          gtag('config', 'AW-962053095');
        `}</Script>
      </body>
    </html>
  );
}
