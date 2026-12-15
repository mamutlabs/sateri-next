/**
 * Santiago de los Caballeros — city-level service pages
 * 39 unique pages at /servicio/{prefix}-en-santiago
 * Content is generated dynamically from content-enrichment templates
 * to ensure uniqueness vs sector pages.
 */
import { SERVICE_CONTENT } from './content-enrichment.js';

const SECTORS_COVERAGE = 'Los Jardines, Cerros de Gurabo, Villa Olga, Reparto del Este, La Trinitaria, Bella Vista, Gurabo, Pontezuela, Cienfuegos, La Esmeralda, Casilda, El Embrujo I, Los Llanos de Gurabo, Las Carmelitas, Los Alamos, Los Colegios, El Dorado, Rincón Largo, La Rosaleda, Reparto Universitario, Quintas de Pontezuela y Los Jardines Metropolitanos';

const SERVICES = {
  "destape-de-tuberias-y-desagues-con-maquina": {
    "serviceCategory": "Plomería",
    "h1Prefix": "Destape de Tuberías y Desagües con Máquina",
    "imageUrl": "https://images.unsplash.com/photo-1585704032915-c3400ca199e7?auto=format&fit=crop&w=1600&q=80",
    "benefits": [
      "Atención el mismo día durante horario laboral",
      "Detección de fugas sin demolición innecesaria",
      "Trabajo con garantía por escrito",
      "Cobertura en todos los sectores de Santiago"
    ]
  },
  "electricista-a-domicilio-24-horas": {
    "serviceCategory": "Electricidad",
    "h1Prefix": "Electricista a Domicilio",
    "imageUrl": "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&w=1600&q=80",
    "benefits": [
      "Electricistas certificados con experiencia comprobable",
      "Diagnóstico con equipos profesionales",
      "Garantía por escrito de mano de obra y materiales",
      "Cobertura completa en Santiago de los Caballeros"
    ]
  },
  "instalacion-de-aire-acondicionado": {
    "serviceCategory": "Climatización",
    "h1Prefix": "Instalación de Aire Acondicionado",
    "imageUrl": "https://images.unsplash.com/photo-1545259741-2ea3ebf61fa3?auto=format&fit=crop&w=1600&q=80",
    "benefits": [
      "Técnicos certificados en marcas líderes",
      "Diagnóstico el mismo día",
      "Garantía por escrito de 90 días",
      "Cobertura en todo Santiago de los Caballeros"
    ]
  },
  "instalacion-de-bombas-de-agua": {
    "serviceCategory": "Plomería",
    "h1Prefix": "Instalación de Bombas de Agua",
    "imageUrl": "https://images.unsplash.com/photo-1585704032915-c3400ca199e7?auto=format&fit=crop&w=1600&q=80",
    "benefits": [
      "Atención el mismo día durante horario laboral",
      "Detección de fugas sin demolición innecesaria",
      "Trabajo con garantía por escrito",
      "Cobertura en todos los sectores de Santiago"
    ]
  },
  "instalacion-de-breakers-y-paneles-electricos": {
    "serviceCategory": "Electricidad",
    "h1Prefix": "Instalación de Breakers y Paneles Eléctricos",
    "imageUrl": "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&w=1600&q=80",
    "benefits": [
      "Electricistas certificados con experiencia comprobable",
      "Diagnóstico con equipos profesionales",
      "Garantía por escrito de mano de obra y materiales",
      "Cobertura completa en Santiago de los Caballeros"
    ]
  },
  "instalacion-de-camaras-de-seguridad-cctv": {
    "serviceCategory": "Seguridad",
    "h1Prefix": "Instalación de Cámaras de Seguridad CCTV",
    "imageUrl": "https://images.unsplash.com/photo-1557597774-9d273e3f421f?auto=format&fit=crop&w=1600&q=80",
    "benefits": [
      "Sistemas con acceso remoto desde celular",
      "Configuración e instalación incluida",
      "Cámaras con visión nocturna",
      "Garantía por escrito en equipos y mano de obra"
    ]
  },
  "instalacion-de-inodoros-y-lavamanos": {
    "serviceCategory": "Plomería",
    "h1Prefix": "Instalación de Inodoros y Lavamanos",
    "imageUrl": "https://images.unsplash.com/photo-1585704032915-c3400ca199e7?auto=format&fit=crop&w=1600&q=80",
    "benefits": [
      "Atención el mismo día durante horario laboral",
      "Detección de fugas sin demolición innecesaria",
      "Trabajo con garantía por escrito",
      "Cobertura en todos los sectores de Santiago"
    ]
  },
  "instalacion-de-lamparas-y-abanicos-de-techo": {
    "serviceCategory": "Electricidad",
    "h1Prefix": "Instalación de Lámparas y Abanicos de Techo",
    "imageUrl": "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&w=1600&q=80",
    "benefits": [
      "Electricistas certificados con experiencia comprobable",
      "Diagnóstico con equipos profesionales",
      "Garantía por escrito de mano de obra y materiales",
      "Cobertura completa en Santiago de los Caballeros"
    ]
  },
  "instalacion-de-plomeria": {
    "serviceCategory": "Plomería",
    "h1Prefix": "Instalación de Plomería",
    "imageUrl": "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=2400&q=80",
    "benefits": [
      "Atención el mismo día durante horario laboral",
      "Detección de fugas sin demolición innecesaria",
      "Trabajo con garantía por escrito",
      "Cobertura en todos los sectores de Santiago"
    ]
  },
  "instalacion-electrica": {
    "serviceCategory": "Electricidad",
    "h1Prefix": "Instalación Eléctrica",
    "imageUrl": "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=2400&q=80",
    "benefits": [
      "Electricistas certificados con experiencia comprobable",
      "Diagnóstico con equipos profesionales",
      "Garantía por escrito de mano de obra y materiales",
      "Cobertura completa en Santiago de los Caballeros"
    ]
  },
  "lavanderia-a-domicilio": {
    "serviceCategory": "Lavandería",
    "h1Prefix": "Lavandería a Domicilio",
    "metaTitle": "Lavandería a Domicilio en Santiago: Recogida y Entrega | SATERI",
    "metaDescription": "Lavandería en Santiago de los Caballeros que recoge y entrega su ropa a domicilio. Lavado, secado y doblado incluido; servicio estándar en 24–48 horas. Pida por WhatsApp.",
    "imageUrl": "https://images.unsplash.com/photo-1545173168-9f1947eebb7f?auto=format&fit=crop&w=2400&q=80",
    "benefits": [
      "Recogida y entrega a domicilio",
      "Lavado, secado y doblado incluido",
      "Servicio estándar 24-48 horas",
      "Cobertura en todos los sectores de Santiago"
    ]
  },
  "limpieza-de-cocinas": {
    "serviceCategory": "Limpieza",
    "h1Prefix": "Limpieza Profesional de Cocinas",
    "imageUrl": "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=2400&q=80",
    "benefits": [
      "Personal verificado con referencias",
      "Equipos y productos profesionales incluidos",
      "Servicios únicos o recurrentes",
      "Cobertura en todos los sectores de Santiago"
    ]
  },
  "limpieza-de-muebles": {
    "serviceCategory": "Limpieza",
    "h1Prefix": "Limpieza Profesional de Muebles",
    "imageUrl": "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=2400&q=80",
    "benefits": [
      "Personal verificado con referencias",
      "Equipos y productos profesionales incluidos",
      "Servicios únicos o recurrentes",
      "Cobertura en todos los sectores de Santiago"
    ]
  },
  "limpieza-de-tinacos-y-cisternas": {
    "serviceCategory": "Plomería",
    "h1Prefix": "Limpieza de Tinacos y Cisternas",
    "imageUrl": "https://images.unsplash.com/photo-1585704032915-c3400ca199e7?auto=format&fit=crop&w=1600&q=80",
    "benefits": [
      "Atención el mismo día durante horario laboral",
      "Detección de fugas sin demolición innecesaria",
      "Trabajo con garantía por escrito",
      "Cobertura en todos los sectores de Santiago"
    ]
  },
  "mantenimiento-de-aire-acondicionado": {
    "serviceCategory": "Climatización",
    "h1Prefix": "Mantenimiento de Aire Acondicionado",
    "imageUrl": "https://images.unsplash.com/photo-1631545806609-ec38b6f0e6a7?auto=format&fit=crop&w=2400&q=80",
    "benefits": [
      "Técnicos certificados en marcas líderes",
      "Diagnóstico el mismo día",
      "Garantía por escrito de 90 días",
      "Cobertura en todo Santiago de los Caballeros"
    ]
  },
  "mantenimiento-de-neveras-inverter": {
    "serviceCategory": "Línea Blanca",
    "h1Prefix": "Mantenimiento de Neveras Inverter",
    "imageUrl": "https://images.unsplash.com/photo-1584286595398-a59f21d313f5?auto=format&fit=crop&w=1600&q=80",
    "benefits": [
      "Técnicos especializados por tipo de equipo",
      "Reparación en su hogar sin trasladar el equipo",
      "Repuestos originales o compatibles certificados",
      "Garantía por escrito en cada reparación"
    ]
  },
  "mantenimiento-electrico": {
    "serviceCategory": "Electricidad",
    "h1Prefix": "Mantenimiento Eléctrico",
    "imageUrl": "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=2400&q=80",
    "benefits": [
      "Electricistas certificados con experiencia comprobable",
      "Diagnóstico con equipos profesionales",
      "Garantía por escrito de mano de obra y materiales",
      "Cobertura completa en Santiago de los Caballeros"
    ]
  },
  "plomero-a-domicilio-24-horas": {
    "serviceCategory": "Plomería",
    "h1Prefix": "Plomero a Domicilio",
    "imageUrl": "https://images.unsplash.com/photo-1585704032915-c3400ca199e7?auto=format&fit=crop&w=1600&q=80",
    "benefits": [
      "Atención el mismo día durante horario laboral",
      "Detección de fugas sin demolición innecesaria",
      "Trabajo con garantía por escrito",
      "Cobertura en todos los sectores de Santiago"
    ]
  },
  "pulido-de-pisos": {
    "serviceCategory": "Limpieza",
    "h1Prefix": "Pulido de Pisos",
    "imageUrl": "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=2400&q=80",
    "benefits": [
      "Personal verificado con referencias",
      "Equipos y productos profesionales incluidos",
      "Servicios únicos o recurrentes",
      "Cobertura en todos los sectores de Santiago"
    ]
  },
  "reparacion-de-aire-acondicionado": {
    "serviceCategory": "Climatización",
    "h1Prefix": "Reparación de Aire Acondicionado",
    "imageUrl": "https://images.unsplash.com/photo-1631545806609-ec38b6f0e6a7?auto=format&fit=crop&w=2400&q=80",
    "benefits": [
      "Técnicos certificados en marcas líderes",
      "Diagnóstico el mismo día",
      "Garantía por escrito de 90 días",
      "Cobertura en todo Santiago de los Caballeros"
    ]
  },
  "reparacion-de-aire-acondicionado-inverter": {
    "serviceCategory": "Climatización",
    "h1Prefix": "Reparación de Aire Acondicionado Inverter",
    "imageUrl": "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=1600&q=80",
    "benefits": [
      "Técnicos certificados en marcas líderes",
      "Diagnóstico el mismo día",
      "Garantía por escrito de 90 días",
      "Cobertura en todo Santiago de los Caballeros"
    ]
  },
  "reparacion-de-congeladores-y-cuartos-frios": {
    "serviceCategory": "Refrigeración Comercial",
    "h1Prefix": "Reparación de Congeladores y Cuartos Fríos",
    "imageUrl": "https://images.unsplash.com/photo-1588523326759-4d870d03b306?auto=format&fit=crop&w=1600&q=80",
    "benefits": [
      "Atención prioritaria para emergencias",
      "Técnicos especializados en equipos comerciales",
      "Mantenimiento preventivo programado",
      "Cobertura en Santiago de los Caballeros y alrededores"
    ]
  },
  "reparacion-de-cortocircuitos-electricos": {
    "serviceCategory": "Electricidad",
    "h1Prefix": "Reparación de Cortocircuitos Eléctricos",
    "imageUrl": "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&w=1600&q=80",
    "benefits": [
      "Electricistas certificados con experiencia comprobable",
      "Diagnóstico con equipos profesionales",
      "Garantía por escrito de mano de obra y materiales",
      "Cobertura completa en Santiago de los Caballeros"
    ]
  },
  "reparacion-de-estufas-a-gas": {
    "serviceCategory": "Línea Blanca",
    "h1Prefix": "Reparación de Estufas a Gas",
    "imageUrl": "https://images.unsplash.com/photo-1556910103-1c02745a8050?auto=format&fit=crop&w=1600&q=80",
    "benefits": [
      "Técnicos especializados por tipo de equipo",
      "Reparación en su hogar sin trasladar el equipo",
      "Repuestos originales o compatibles certificados",
      "Garantía por escrito en cada reparación"
    ]
  },
  "reparacion-de-filtraciones-y-fugas-de-agua": {
    "serviceCategory": "Plomería",
    "h1Prefix": "Reparación de Filtraciones y Fugas de Agua",
    "imageUrl": "https://images.unsplash.com/photo-1585704032915-c3400ca199e7?auto=format&fit=crop&w=1600&q=80",
    "benefits": [
      "Atención el mismo día durante horario laboral",
      "Detección de fugas sin demolición innecesaria",
      "Trabajo con garantía por escrito",
      "Cobertura en todos los sectores de Santiago"
    ]
  },
  "reparacion-de-lavadora": {
    "serviceCategory": "Línea Blanca",
    "h1Prefix": "Reparación de Lavadora",
    "imageUrl": "https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?auto=format&fit=crop&w=2400&q=80",
    "benefits": [
      "Técnicos especializados por tipo de equipo",
      "Reparación en su hogar sin trasladar el equipo",
      "Repuestos originales o compatibles certificados",
      "Garantía por escrito en cada reparación"
    ]
  },
  "reparacion-de-lavadoras-automaticas": {
    "serviceCategory": "Línea Blanca",
    "h1Prefix": "Reparación de Lavadoras Automáticas",
    "imageUrl": "https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?auto=format&fit=crop&w=1600&q=80",
    "benefits": [
      "Técnicos especializados por tipo de equipo",
      "Reparación en su hogar sin trasladar el equipo",
      "Repuestos originales o compatibles certificados",
      "Garantía por escrito en cada reparación"
    ]
  },
  "reparacion-de-lavavajillas": {
    "serviceCategory": "Línea Blanca",
    "h1Prefix": "Reparación de Lavavajillas",
    "imageUrl": "https://images.unsplash.com/photo-1584568694244-14fbdf83bd30?auto=format&fit=crop&w=2400&q=80",
    "benefits": [
      "Técnicos especializados por tipo de equipo",
      "Reparación en su hogar sin trasladar el equipo",
      "Repuestos originales o compatibles certificados",
      "Garantía por escrito en cada reparación"
    ]
  },
  "reparacion-de-nevera": {
    "serviceCategory": "Línea Blanca",
    "h1Prefix": "Reparación de Nevera",
    "imageUrl": "https://images.unsplash.com/photo-1584568694244-14fbdf83bd30?auto=format&fit=crop&w=2400&q=80",
    "benefits": [
      "Técnicos especializados por tipo de equipo",
      "Reparación en su hogar sin trasladar el equipo",
      "Repuestos originales o compatibles certificados",
      "Garantía por escrito en cada reparación"
    ]
  },
  "reparacion-de-neveras-y-refrigeradores": {
    "serviceCategory": "Línea Blanca",
    "h1Prefix": "Reparación de Neveras y Refrigeradores",
    "imageUrl": "https://images.unsplash.com/photo-1584286595398-a59f21d313f5?auto=format&fit=crop&w=1600&q=80",
    "benefits": [
      "Técnicos especializados por tipo de equipo",
      "Reparación en su hogar sin trasladar el equipo",
      "Repuestos originales o compatibles certificados",
      "Garantía por escrito en cada reparación"
    ]
  },
  "reparacion-de-secadora": {
    "serviceCategory": "Línea Blanca",
    "h1Prefix": "Reparación de Secadora",
    "imageUrl": "https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?auto=format&fit=crop&w=2400&q=80",
    "benefits": [
      "Técnicos especializados por tipo de equipo",
      "Reparación en su hogar sin trasladar el equipo",
      "Repuestos originales o compatibles certificados",
      "Garantía por escrito en cada reparación"
    ]
  },
  "reparacion-de-secadoras-a-gas-y-electricas": {
    "serviceCategory": "Línea Blanca",
    "h1Prefix": "Reparación de Secadoras a Gas y Eléctricas",
    "imageUrl": "https://images.unsplash.com/photo-1582735689369-4fe89db7114c?auto=format&fit=crop&w=1600&q=80",
    "benefits": [
      "Técnicos especializados por tipo de equipo",
      "Reparación en su hogar sin trasladar el equipo",
      "Repuestos originales o compatibles certificados",
      "Garantía por escrito en cada reparación"
    ]
  },
  "reparacion-de-tarjeta-de-aire-acondicionado": {
    "serviceCategory": "Climatización",
    "h1Prefix": "Reparación de Tarjeta de Aire Acondicionado",
    "imageUrl": "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=1600&q=80",
    "benefits": [
      "Técnicos certificados en marcas líderes",
      "Diagnóstico el mismo día",
      "Garantía por escrito de 90 días",
      "Cobertura en todo Santiago de los Caballeros"
    ]
  },
  "reparacion-de-tuberias": {
    "serviceCategory": "Plomería",
    "h1Prefix": "Reparación de Tuberías",
    "imageUrl": "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=2400&q=80",
    "benefits": [
      "Atención el mismo día durante horario laboral",
      "Detección de fugas sin demolición innecesaria",
      "Trabajo con garantía por escrito",
      "Cobertura en todos los sectores de Santiago"
    ]
  },
  "reparacion-e-instalacion-de-intercoms": {
    "serviceCategory": "Seguridad",
    "h1Prefix": "Reparación e Instalación de Intercoms",
    "imageUrl": "https://images.unsplash.com/photo-1557597774-9d273e3f421f?auto=format&fit=crop&w=1600&q=80",
    "benefits": [
      "Sistemas con acceso remoto desde celular",
      "Configuración e instalación incluida",
      "Cámaras con visión nocturna",
      "Garantía por escrito en equipos y mano de obra"
    ]
  },
  "reparacion-electrica": {
    "serviceCategory": "Electricidad",
    "h1Prefix": "Reparación Eléctrica",
    "imageUrl": "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=2400&q=80",
    "benefits": [
      "Electricistas certificados con experiencia comprobable",
      "Diagnóstico con equipos profesionales",
      "Garantía por escrito de mano de obra y materiales",
      "Cobertura completa en Santiago de los Caballeros"
    ]
  },
  "tecnico-de-aire-acondicionado-a-domicilio": {
    "serviceCategory": "Climatización",
    "h1Prefix": "Técnico de Aire Acondicionado a Domicilio",
    "imageUrl": "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=1600&q=80",
    "benefits": [
      "Técnicos certificados en marcas líderes",
      "Diagnóstico el mismo día",
      "Garantía por escrito de 90 días",
      "Cobertura en todo Santiago de los Caballeros"
    ]
  },
  "tecnico-de-hornos-electricos-y-microondas": {
    "serviceCategory": "Línea Blanca",
    "h1Prefix": "Técnico de Hornos Eléctricos y Microondas",
    "imageUrl": "https://images.unsplash.com/photo-1556910103-1c02745a8050?auto=format&fit=crop&w=1600&q=80",
    "benefits": [
      "Técnicos especializados por tipo de equipo",
      "Reparación en su hogar sin trasladar el equipo",
      "Repuestos originales o compatibles certificados",
      "Garantía por escrito en cada reparación"
    ]
  },
  "tecnico-de-lavadoras-a-domicilio": {
    "serviceCategory": "Línea Blanca",
    "h1Prefix": "Técnico de Lavadoras a Domicilio",
    "imageUrl": "https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?auto=format&fit=crop&w=1600&q=80",
    "benefits": [
      "Técnicos especializados por tipo de equipo",
      "Reparación en su hogar sin trasladar el equipo",
      "Repuestos originales o compatibles certificados",
      "Garantía por escrito en cada reparación"
    ]
  }
};

export function getAllSantiagoSlugs() {
  return Object.keys(SERVICES).map((prefix) => `${prefix}-en-santiago`);
}

export function getSantiagoPage(slug) {
  if (!slug.endsWith('-en-santiago')) return null;
  const prefix = slug.slice(0, -'-en-santiago'.length);
  const svc = SERVICES[prefix];
  if (!svc) return null;

  const tplFn = SERVICE_CONTENT[prefix];
  const baseParagraphs = tplFn ? tplFn('Santiago de los Caballeros') : [];

  const coverageParagraph = `SATERI cubre todos los sectores de Santiago de los Caballeros, incluyendo: ${SECTORS_COVERAGE}. Sin importar en qué zona de la ciudad se encuentre, asignamos un técnico certificado disponible en su área. La respuesta promedio es de menos de 30 minutos durante horario laboral.`;

  const trustParagraph = `Cada técnico SATERI pasa por verificación de antecedentes, validación de experiencia y entrenamiento en protocolos de servicio. Esto nos permite ofrecer garantía por escrito en cada trabajo realizado en Santiago de los Caballeros, con la confianza de saber exactamente quién entra a su hogar o negocio.`;

  const content = [...baseParagraphs, coverageParagraph, trustParagraph].join('\n');

  return {
    id: slug,
    slug,
    status: 'published',
    serviceCategory: svc.serviceCategory,
    h1: `${svc.h1Prefix} en Santiago de los Caballeros`,
    // metaTitle/metaDescription propios cuando la plantilla general no describe bien el servicio.
    metaTitle: svc.metaTitle || `${svc.h1Prefix} en Santiago de los Caballeros | SATERI`,
    metaDescription: svc.metaDescription || `${svc.h1Prefix} en Santiago de los Caballeros. Técnicos certificados con cobertura en todos los sectores, atención el mismo día y garantía por escrito.`,
    heroText: `Servicio profesional de ${svc.h1Prefix.toLowerCase()} con cobertura completa en Santiago de los Caballeros. Técnicos certificados, respuesta el mismo día y garantía por escrito en cada trabajo.`,
    benefits: svc.benefits,
    content,
    imageUrl: svc.imageUrl,
  };
}

export function getAllSantiagoPages() {
  return Object.keys(SERVICES).map((prefix) => getSantiagoPage(`${prefix}-en-santiago`));
}
