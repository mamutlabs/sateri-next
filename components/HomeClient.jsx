'use client';
import React from 'react';
import { useRouter } from 'next/navigation';
import HeroSearch from './HeroSearch';
import ServicesCarousel from './ServicesCarousel';
import SectorsMap from './SectorsMap';
import HowItWorks from './HowItWorks';
import CtaBand from './CtaBand';
import WhatsAppCapture from './WhatsAppCapture';
import NuevosServicios from './NuevosServicios';

/* Map service categories to hub page slugs */
const CATEGORY_HUB = {
  'Climatización': '/servicios/aire-acondicionado-en-santiago',
  'Plomería': '/servicios/plomero-en-santiago',
  'Electricidad': '/servicios/electricista-en-santiago',
  'Línea Blanca': '/servicios/reparacion-de-electrodomesticos-en-santiago',
  'Limpieza': '/servicios/limpieza-profesional-en-santiago',
  'Seguridad': '/servicios/camaras-de-seguridad-en-santiago',
  'Lavandería': '/servicios/lavanderia-a-domicilio-en-santiago',
  'Refrigeración Comercial': '/servicios/refrigeracion-comercial-en-santiago',
  'Carpintería en melamina': '/servicios/carpinteria-en-melamina-en-santiago',
  'Pisos y paredes': '/servicios/pisos-y-paredes-en-santiago',
  'Jacuzzis, calentadores y bombas de calor': '/servicios/jacuzzis-calentadores-y-bombas-de-calor-en-santiago',
};

export default function HomeClient({ pages }) {
  const router = useRouter();

  return (
    <>
      <HeroSearch
        pages={pages}
        onSelectService={(page) => page ? router.push(`/servicio/${page.slug}`) : router.push('/contact')}
        categoryHubs={CATEGORY_HUB}
      />
      <ServicesCarousel
        pages={pages}
        onSelectCategory={(cat) => {
          const hub = CATEGORY_HUB[cat.serviceCategory];
          router.push(hub || '/contact');
        }}
      />
      <NuevosServicios />
      <SectorsMap />
      <HowItWorks />
      <WhatsAppCapture />
      <CtaBand />
    </>
  );
}
