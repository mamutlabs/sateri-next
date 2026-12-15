/**
 * Hub pages — city-level service pages targeting medium-tail keywords
 * These pages aggregate sector-specific pages and target higher-volume queries
 * like "plomero en santiago" instead of "plomero en villa olga"
 */

import { GRUPOS, getServiciosDeGrupo } from './servicios-nuevos.js';

/** Tarjetas de servicio con enlace, armadas desde lib/servicios-nuevos.js. */
const tarjetas = (grupo) =>
  getServiciosDeGrupo(grupo).map((s) => ({
    name: s.nombre,
    desc: s.heroText,
    icon: s.icon,
    href: `/servicio/${s.slug}`,
  }));

const HUBS = [
  {
    slug: 'aire-acondicionado-en-santiago',
    category: 'Climatización',
    title: 'Aire Acondicionado en Santiago de los Caballeros',
    metaTitle: 'Técnico de Aire Acondicionado en Santiago — Instalación y Reparación | SATERI',
    metaDescription: 'Servicio técnico de aire acondicionado en Santiago de los Caballeros. Instalación, reparación, mantenimiento de split, inverter y central. Respuesta el mismo día.',
    heroText: 'Instalación, reparación y mantenimiento de aires acondicionados en todos los sectores de Santiago. Técnicos certificados con respuesta el mismo día.',
    icon: 'ac_unit',
    imageUrl: 'https://images.unsplash.com/photo-1631545806609-05548136406b?w=2400&auto=format',
    services: [
      { name: 'Instalación de Aire Acondicionado', desc: 'Split, inverter, central y multi-split. Incluye evaluación del espacio, instalación eléctrica y prueba de funcionamiento.', icon: 'build' },
      { name: 'Reparación de Aire Acondicionado', desc: 'Diagnóstico y reparación de todas las marcas: LG, Samsung, Carrier, York, Midea, Daikin. Fallas de compresor, fugas de gas, problemas eléctricos.', icon: 'handyman' },
      { name: 'Mantenimiento Preventivo', desc: 'Limpieza de filtros, verificación de gas refrigerante, limpieza de serpentines y revisión eléctrica. Recomendado cada 4-6 meses.', icon: 'event_repeat' },
      { name: 'Reparación de Tarjeta Electrónica', desc: 'Diagnóstico y reparación de tarjetas de control para equipos inverter y convencionales.', icon: 'memory' },
      { name: 'Técnico a Domicilio', desc: 'Servicio de diagnóstico y reparación directamente en su hogar u oficina. Sin costo adicional por desplazamiento dentro de Santiago.', icon: 'home' },
      { name: 'Equipos Inverter', desc: 'Especialistas en tecnología inverter. Instalación correcta, carga de refrigerante y configuración para máximo ahorro energético.', icon: 'bolt' },
    ],
    content: [
      'Santiago de los Caballeros registra temperaturas que superan los 30°C durante la mayor parte del año. Un aire acondicionado en óptimas condiciones no es un lujo sino una necesidad para mantener la comodidad y productividad en el hogar y la oficina.',
      'SATERI conecta a los hogares y negocios de Santiago con técnicos de climatización certificados y auditados. Cada técnico tiene mínimo 3 años de experiencia comprobable en su especialidad y pasa por un proceso de verificación antes de ser asignado.',
      'Atendemos todos los sectores de Santiago incluyendo Los Jardines, Cerros de Gurabo, Villa Olga, Reparto del Este, La Trinitaria, Bella Vista, Gurabo, La Esmeralda, Pontezuela, Cienfuegos y más. La respuesta promedio es de menos de 30 minutos durante horario laboral.',
    ],
    faqs: [
      { q: '¿Cuánto cuesta instalar un aire acondicionado en Santiago?', a: 'El costo de instalación varía según la capacidad del equipo y la complejidad de la instalación. Un técnico SATERI evalúa su espacio sin compromiso y le da un presupuesto cerrado antes de comenzar.' },
      { q: '¿Cuánto tiempo tarda una reparación de aire acondicionado?', a: 'La mayoría de las reparaciones residenciales se completan el mismo día, en 1 a 3 horas dependiendo del diagnóstico. Si se requiere un repuesto especial, le informamos el tiempo estimado antes de proceder.' },
      { q: '¿Atienden emergencias de aire acondicionado?', a: 'Sí, atendemos emergencias de climatización el mismo día durante horario laboral (lunes a viernes 8am-6pm, sábados 9am-2pm). Contáctenos por WhatsApp para asignación inmediata.' },
      { q: '¿Qué marcas de aire acondicionado reparan?', a: 'Reparamos todas las marcas disponibles en el mercado dominicano: LG, Samsung, Carrier, York, Midea, Daikin, Panasonic, Hisense y más. Tanto equipos convencionales como inverter.' },
    ],
    slugPattern: 'aire-acondicionado',
  },
  {
    slug: 'plomero-en-santiago',
    category: 'Plomería',
    title: 'Plomero en Santiago de los Caballeros',
    metaTitle: 'Plomero en Santiago de los Caballeros — Servicio a Domicilio | SATERI',
    metaDescription: 'Plomero certificado en Santiago. Reparación de tuberías, filtraciones, destape de drenajes, instalación de bombas y más. Servicio el mismo día con garantía.',
    heroText: 'Plomeros certificados disponibles en todos los sectores de Santiago. Reparamos filtraciones, destapamos tuberías y realizamos instalaciones con garantía por escrito.',
    icon: 'plumbing',
    imageUrl: 'https://images.unsplash.com/photo-1585704032915-c3400ca199e7?w=2400&auto=format',
    services: [
      { name: 'Reparación de Tuberías', desc: 'Detección y reparación de tuberías rotas, corroídas o con fugas. Trabajamos con PVC, cobre y tuberías galvanizadas.', icon: 'water_damage' },
      { name: 'Filtraciones y Fugas de Agua', desc: 'Localización precisa y reparación de filtraciones en paredes, techos y pisos sin demoliciones innecesarias.', icon: 'water_drop' },
      { name: 'Destape de Tuberías y Drenajes', desc: 'Destape mecánico con máquina profesional de tuberías, drenajes, inodoros y fregaderos obstruidos.', icon: 'plumbing' },
      { name: 'Instalación de Bombas de Agua', desc: 'Instalación y reparación de bombas de agua residenciales y comerciales. Incluye configuración de presión.', icon: 'water_pump', href: '/servicio/instalacion-de-bombas-de-agua-en-santiago' },
      { name: 'Instalación de Calentadores de Agua', desc: 'Venta e instalación de calentadores eléctricos, de gas e instantáneos, con su conexión eléctrica o de gas.', icon: 'water_heater', href: '/servicio/instalacion-de-calentadores-de-agua-en-santiago' },
      { name: 'Instalación de Inodoros y Lavamanos', desc: 'Instalación y reemplazo de inodoros, lavamanos, grifería y accesorios de baño.', icon: 'bathroom' },
      { name: 'Limpieza de Tinacos y Cisternas', desc: 'Limpieza, desinfección y mantenimiento de tanques de agua para garantizar agua limpia en su hogar.', icon: 'cleaning_services' },
    ],
    content: [
      'Los problemas de plomería no esperan. Una tubería rota o una filtración pueden causar daños estructurales significativos si no se atienden a tiempo. SATERI pone a su disposición plomeros certificados en Santiago de los Caballeros con disponibilidad el mismo día.',
      'Cada plomero asignado por SATERI cuenta con herramienta profesional completa, incluyendo equipo de detección de fugas y máquina de destape. Esto permite resolver la mayoría de los problemas en una sola visita, sin necesidad de regresar.',
      'Ofrecemos cobertura en todos los sectores de Santiago: Los Jardines, Cerros de Gurabo, Villa Olga, Reparto del Este, La Trinitaria, Bella Vista, Gurabo, Pontezuela, Cienfuegos, Hoya del Caimito y toda el área metropolitana.',
    ],
    faqs: [
      { q: '¿Cuánto cobra un plomero en Santiago?', a: 'El costo depende del tipo de trabajo. Un técnico SATERI le da un presupuesto cerrado antes de comenzar, sin cargos ocultos. Le contactamos en menos de 30 minutos para coordinar la visita.' },
      { q: '¿Atienden emergencias de plomería?', a: 'Sí, atendemos emergencias de plomería el mismo día en Santiago durante horario laboral. Para tubería rota o inundación, contáctenos por WhatsApp para asignación inmediata.' },
      { q: '¿El plomero trae las herramientas?', a: 'Sí, todos nuestros plomeros llegan con herramienta profesional completa y los repuestos más comunes. Si se necesita un repuesto especial, se lo informamos antes de proceder.' },
    ],
    slugPattern: 'plomeria|plomero|tuberias|filtraciones|bombas-de-agua|inodoros|tinacos|destape',
  },
  {
    slug: 'electricista-en-santiago',
    category: 'Electricidad',
    title: 'Electricista en Santiago de los Caballeros',
    metaTitle: 'Electricista en Santiago de los Caballeros — A Domicilio | SATERI',
    metaDescription: 'Electricista certificado en Santiago. Reparación de cortocircuitos, instalación de paneles, cableado y más. Diagnóstico el mismo día con garantía escrita.',
    heroText: 'Electricistas certificados en Santiago de los Caballeros. Desde diagnósticos eléctricos hasta instalaciones completas, con garantía por escrito en cada servicio.',
    icon: 'bolt',
    imageUrl: 'https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=2400&auto=format',
    services: [
      { name: 'Reparación Eléctrica', desc: 'Diagnóstico y reparación de fallas eléctricas residenciales y comerciales. Cortocircuitos, apagones parciales y problemas de voltaje.', icon: 'electrical_services' },
      { name: 'Instalación Eléctrica', desc: 'Cableado nuevo, ampliación de circuitos, puntos de tomacorriente y preparación eléctrica para equipos de alto consumo.', icon: 'cable' },
      { name: 'Paneles y Breakers', desc: 'Instalación, reemplazo y actualización de paneles eléctricos, breakers y sistemas de protección.', icon: 'settings_input_component' },
      { name: 'Lámparas y Abanicos', desc: 'Instalación de lámparas decorativas, abanicos de techo, iluminación LED y sistemas de alumbrado exterior.', icon: 'light' },
      { name: 'Cortocircuitos', desc: 'Localización y reparación de cortocircuitos, cables recalentados y puntos calientes en la instalación.', icon: 'flash_on' },
      { name: 'Electricista a Domicilio', desc: 'Servicio de electricista a domicilio en horario laboral, con atención el mismo día para fallas urgentes.', icon: 'schedule', href: '/servicio/electricista-a-domicilio-24-horas-en-santiago' },
    ],
    content: [
      'Los problemas eléctricos representan un riesgo de seguridad que no debe ignorarse. Un cable recalentado, un breaker que salta constantemente o un cortocircuito pueden provocar incendios si no se atienden correctamente por un profesional.',
      'SATERI asigna electricistas certificados con experiencia comprobable en diagnóstico y reparación eléctrica residencial y comercial. Cada trabajo incluye garantía documentada sobre mano de obra y materiales.',
      'Cubrimos todos los sectores de Santiago de los Caballeros con tiempo de respuesta promedio de menos de 30 minutos durante horario laboral.',
    ],
    faqs: [
      { q: '¿Los electricistas están certificados?', a: 'Sí, todos los electricistas asignados por SATERI están certificados y pasan por un proceso de verificación de antecedentes, experiencia y habilidades técnicas.' },
      { q: '¿Atienden emergencias eléctricas?', a: 'Sí, atendemos emergencias eléctricas el mismo día en Santiago durante horario laboral (lunes a viernes 8am-6pm, sábados 9am-2pm).' },
      { q: '¿Pueden actualizar mi panel eléctrico?', a: 'Sí, evaluamos su instalación actual y recomendamos las mejoras necesarias para soportar la carga eléctrica de su hogar de forma segura.' },
    ],
    slugPattern: 'electri|cortocircuitos|breakers|lamparas|abanicos',
  },
  {
    slug: 'reparacion-de-electrodomesticos-en-santiago',
    category: 'Línea Blanca',
    title: 'Reparación de Electrodomésticos en Santiago',
    metaTitle: 'Reparación de Electrodomésticos en Santiago — Línea Blanca | SATERI',
    metaDescription: 'Reparación de lavadoras, neveras, secadoras, estufas y lavavajillas en Santiago de los Caballeros. Técnicos certificados con repuestos originales y garantía.',
    heroText: 'Reparamos lavadoras, neveras, secadoras, estufas y todo tipo de electrodomésticos en Santiago. Técnicos especializados con repuestos y garantía por escrito.',
    icon: 'kitchen',
    imageUrl: 'https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?w=2400&auto=format',
    services: [
      { name: 'Reparación de Lavadoras', desc: 'Reparación de lavadoras automáticas de todas las marcas. Problemas de centrifugado, drenaje, motor y tarjeta electrónica.', icon: 'local_laundry_service' },
      { name: 'Reparación de Neveras', desc: 'Reparación de neveras y refrigeradores convencionales e inverter. Problemas de enfriamiento, compresor, termostato y fugas.', icon: 'kitchen' },
      { name: 'Reparación de Secadoras', desc: 'Reparación de secadoras a gas y eléctricas. Problemas de calentamiento, ventilación, timer y tambor.', icon: 'dry_cleaning' },
      { name: 'Reparación de Estufas', desc: 'Reparación de estufas a gas. Problemas de encendido, válvulas, quemadores y horno.', icon: 'outdoor_grill' },
      { name: 'Hornos y Microondas', desc: 'Reparación de hornos eléctricos y microondas. Problemas de calentamiento, temporizador y magnetrón.', icon: 'microwave' },
      { name: 'Lavavajillas', desc: 'Reparación de lavavajillas de todas las marcas. Problemas de lavado, drenaje, secado y fugas de agua.', icon: 'countertops' },
    ],
    content: [
      'Antes de reemplazar un electrodoméstico costoso, consulte a un técnico. La mayoría de las fallas de lavadoras, neveras y secadoras tienen reparación a una fracción del costo de un equipo nuevo.',
      'Los técnicos de línea blanca de SATERI están especializados por tipo de equipo y llegan con las herramientas y repuestos más comunes para resolver el problema en una sola visita.',
      'Atendemos todas las marcas disponibles en República Dominicana: LG, Samsung, Whirlpool, Mabe, Frigidaire, GE, Bosch y más. Servicio disponible en todos los sectores de Santiago.',
    ],
    faqs: [
      { q: '¿Vale la pena reparar una lavadora vieja?', a: 'En la mayoría de los casos, sí. Si la reparación cuesta menos del 50% del valor de un equipo nuevo y el electrodoméstico tiene menos de 10 años, la reparación es la opción más económica.' },
      { q: '¿Traen los repuestos?', a: 'Nuestros técnicos llevan los repuestos más comunes. Si se necesita una pieza especial, la conseguimos y coordinamos una segunda visita sin costo adicional de desplazamiento.' },
      { q: '¿Cuánto tarda la reparación de una nevera?', a: 'La mayoría de las reparaciones de nevera se completan el mismo día en 1-3 horas. Si requiere recarga de gas refrigerante o cambio de compresor, puede tomar hasta medio día.' },
    ],
    slugPattern: 'nevera|lavadora|secadora|estufa|horno|microondas|lavavajillas|linea-blanca|inverter',
  },
  {
    slug: 'limpieza-profesional-en-santiago',
    category: 'Limpieza',
    title: 'Limpieza Profesional en Santiago de los Caballeros',
    metaTitle: 'Limpieza Profesional en Santiago — A Domicilio | SATERI',
    metaDescription: 'Servicio de limpieza profesional en Santiago. Limpieza profunda de hogares, cocinas industriales, pulido de pisos y limpieza de muebles. Personal verificado.',
    heroText: 'Limpieza profunda profesional para hogares y negocios en Santiago. Personal verificado, productos profesionales y resultados garantizados.',
    icon: 'cleaning_services',
    imageUrl: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=2400&auto=format',
    services: [
      { name: 'Limpieza de Cocinas', desc: 'Limpieza profunda de cocinas residenciales y comerciales. Desengrase de campanas, hornos, superficies y equipos.', icon: 'countertops' },
      { name: 'Limpieza de Casas y Apartamentos', desc: 'Limpieza general, profunda, de mudanza, después de remodelación y de alquileres a corto plazo. Planes semanales o quincenales.', icon: 'mop', href: '/servicio/limpieza-de-casas-y-apartamentos-en-santiago' },
      { name: 'Pulido y Cristalizado de Pisos', desc: 'Pulido y cristalizado de pisos de mármol, granito y terrazo. Recuperamos el brillo original.', icon: 'grid_on', href: '/servicio/pulido-de-pisos-en-santiago' },
      { name: 'Limpieza de Muebles', desc: 'Limpieza profunda de sofás, sillones, colchones y alfombras con equipos de extracción profesional.', icon: 'weekend' },
    ],
    content: [
      'La limpieza profesional va más allá de lo que se puede lograr con productos domésticos. Nuestro equipo utiliza máquinas de extracción, productos industriales y técnicas especializadas para resultados visiblemente superiores.',
      'Todo el personal de limpieza asignado por SATERI pasa por verificación de antecedentes y referencias laborales. Usted recibe el nombre y foto del personal asignado antes de la visita.',
      'Disponible en todos los sectores de Santiago de los Caballeros con servicio único o planes recurrentes según su necesidad.',
    ],
    faqs: [
      { q: '¿El personal está verificado?', a: 'Sí, todo el personal de limpieza pasa por verificación de antecedentes, referencias laborales y entrevista antes de ser asignado. Le compartimos el perfil antes de la visita.' },
      { q: '¿Traen los productos y equipos?', a: 'Sí, el personal llega con todos los productos y equipos necesarios. No necesita proveer nada.' },
    ],
    slugPattern: 'limpieza|pulido|muebles',
  },
  {
    slug: 'camaras-de-seguridad-en-santiago',
    category: 'Seguridad',
    title: 'Cámaras de Seguridad en Santiago de los Caballeros',
    metaTitle: 'Instalación de Cámaras de Seguridad en Santiago — CCTV | SATERI',
    metaDescription: 'Instalación de cámaras de seguridad CCTV en Santiago. Sistemas para hogares y negocios con acceso remoto, visión nocturna y almacenamiento en nube.',
    heroText: 'Instalación profesional de cámaras de seguridad y sistemas CCTV en hogares y negocios de Santiago. Monitoreo remoto desde su celular.',
    icon: 'videocam',
    imageUrl: 'https://images.unsplash.com/photo-1557597774-9d273605dfa9?w=2400&auto=format',
    services: [
      { name: 'Cámaras de Seguridad CCTV', desc: 'Instalación de sistemas de videovigilancia con cámaras HD, visión nocturna y acceso remoto desde su teléfono.', icon: 'videocam' },
      { name: 'Intercoms', desc: 'Instalación y reparación de sistemas de intercomunicación con video para residencias y edificios.', icon: 'doorbell' },
    ],
    content: [
      'Un sistema de cámaras de seguridad es la inversión más efectiva para proteger su hogar o negocio. La sola presencia de cámaras reduce significativamente la probabilidad de incidentes.',
      'SATERI instala sistemas completos de CCTV con configuración de acceso remoto para que pueda ver sus cámaras desde cualquier lugar a través de su celular. Incluimos cámaras con visión nocturna para protección las 24 horas.',
      'Servicio disponible en todos los sectores de Santiago con evaluación gratuita del perímetro de su propiedad.',
    ],
    faqs: [
      { q: '¿Cuántas cámaras necesito para mi casa?', a: 'Una instalación residencial típica requiere entre 4 y 8 cámaras, cubriendo la entrada principal, garaje, accesos laterales y patio. Un técnico evalúa su propiedad y recomienda la cantidad exacta.' },
      { q: '¿Puedo ver las cámaras desde mi celular?', a: 'Sí, todos los sistemas que instalamos incluyen configuración de acceso remoto. Puede ver sus cámaras en tiempo real y recibir alertas de movimiento desde cualquier lugar.' },
    ],
    slugPattern: 'camaras|seguridad|cctv|intercom',
  },
  {
    slug: 'lavanderia-a-domicilio-en-santiago',
    category: 'Lavandería',
    title: 'Lavandería a Domicilio en Santiago de los Caballeros',
    metaTitle: 'Lavandería a Domicilio en Santiago — Recogida y Entrega | SATERI',
    metaDescription: 'Servicio de lavandería a domicilio en Santiago de los Caballeros. Recogida y entrega de ropa, servicio por libra, lavado especial de delicados.',
    heroText: 'Servicio de lavandería con recogida y entrega a domicilio en todos los sectores de Santiago. Servicio por libra, prendas delicadas y entrega en 24 horas.',
    icon: 'local_laundry_service',
    imageUrl: 'https://images.unsplash.com/photo-1582735689369-4fe89db7114c?w=2400&auto=format',
    services: [
      { name: 'Lavandería a Domicilio', desc: 'Recogida y entrega de ropa a domicilio. Servicio por libra con lavado, secado y doblado incluido.', icon: 'local_laundry_service' },
    ],
    content: [
      'Ahorre tiempo con nuestro servicio de lavandería a domicilio en Santiago. Recogemos su ropa, la lavamos con productos de calidad, la secamos y la devolvemos doblada y lista para guardar.',
      'Ofrecemos servicio regular por libra y tratamiento especial para prendas delicadas. Entrega estándar en 24 horas con opción de servicio express.',
      'Cobertura en los principales sectores de Santiago: Los Jardines, Villa Olga, Cerros de Gurabo, Reparto del Este, La Trinitaria y más.',
    ],
    faqs: [
      { q: '¿Cómo funciona el servicio a domicilio?', a: 'Solicite el servicio por WhatsApp o formulario, recogemos su ropa en la dirección indicada, la procesamos y la devolvemos en 24 horas. Sin necesidad de salir de su casa.' },
      { q: '¿Cuánto cuesta el servicio por libra?', a: 'Contáctenos para conocer las tarifas actualizadas. Ofrecemos precios por libra para servicio regular y tarifas especiales para prendas delicadas.' },
    ],
    slugPattern: 'lavanderia',
  },
  {
    slug: 'refrigeracion-comercial-en-santiago',
    category: 'Refrigeración Comercial',
    title: 'Refrigeración Comercial en Santiago de los Caballeros',
    metaTitle: 'Reparación de Refrigeración Comercial en Santiago | SATERI',
    metaDescription: 'Reparación de cuartos fríos, congeladores comerciales y equipos de refrigeración en Santiago. Técnicos especializados con servicio de emergencia.',
    heroText: 'Reparación y mantenimiento de congeladores comerciales, cuartos fríos y equipos de refrigeración para negocios en Santiago de los Caballeros.',
    icon: 'ac_unit',
    imageUrl: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=2400&auto=format',
    services: [
      { name: 'Cuartos Fríos y Congeladores', desc: 'Reparación y mantenimiento de cuartos fríos, congeladores comerciales, vitrinas refrigeradas y equipos de refrigeración industrial.', icon: 'severe_cold' },
    ],
    content: [
      'La refrigeración comercial es crítica para negocios de alimentos, restaurantes, colmados y supermercados. Una falla puede significar la pérdida de inventario por miles de pesos en pocas horas.',
      'SATERI cuenta con técnicos especializados en refrigeración comercial con capacidad de respuesta de emergencia para minimizar el tiempo de inactividad de su equipo.',
      'Atendemos negocios en todo Santiago de los Caballeros con diagnóstico y reparación el mismo día en la mayoría de los casos.',
    ],
    faqs: [
      { q: '¿Atienden emergencias de refrigeración comercial?', a: 'Sí, entendemos que una falla de refrigeración comercial es urgente. Priorizamos estos casos y ofrecemos respuesta acelerada para minimizar pérdidas de inventario.' },
    ],
    slugPattern: 'congelador|cuartos-frios|refrigeracion-comercial',
  },
  {
    slug: GRUPOS.carpinteria.hubSlug,
    category: GRUPOS.carpinteria.category,
    neutral: true,
    formService: 'Servicio General',
    title: 'Carpintería en Melamina en Santiago de los Caballeros',
    metaTitle: 'Closets, Cocinas y Muebles en Melamina en Santiago | SATERI',
    metaDescription: 'Closets a la medida, walk-in closets, cocinas modulares, muebles y topes en melamina en Santiago de los Caballeros. Medición y evaluación gratis.',
    heroText: 'Closets, cocinas modulares, muebles y topes en melamina, diseñados a la medida de su espacio en Santiago de los Caballeros. Medimos gratis.',
    icon: GRUPOS.carpinteria.icon,
    imageUrl: '/assets/servicios/cocina-melamina.jpg',
    services: tarjetas('carpinteria'),
    content: [
      'La melamina permite hacer muebles a la medida exacta del espacio, en muchos colores y acabados de madera, con una superficie fácil de limpiar. Por eso es el material más usado en Santiago para closets, cocinas modulares y muebles empotrados.',
      'Cada proyecto empieza con una visita gratis: medimos, vemos cómo usa el espacio y le proponemos un diseño. En las zonas con agua o humedad usamos melamina resistente a la humedad.',
      'Como SATERI también hace plomería y electricidad, una cocina nueva puede incluir el cambio del fregadero, tomacorrientes nuevos o la instalación de la campana en el mismo trabajo.',
    ],
    faqs: [
      { q: '¿La medición tiene costo?', a: 'No. La visita para medir y la evaluación son gratis.' },
      { q: '¿Hacen walk-in closets?', a: 'Sí, además de closets de pared, cocinas, muebles y topes.' },
      { q: '¿Puedo cambiar solo las puertas de mi cocina?', a: 'Sí. Si los gabinetes están en buen estado, cambiamos solo las puertas y los tiradores.' },
    ],
  },
  {
    slug: GRUPOS.pisos.hubSlug,
    category: GRUPOS.pisos.category,
    neutral: true,
    formService: 'Servicio General',
    title: 'Pisos y Paredes en Santiago de los Caballeros',
    metaTitle: 'Instalación de Pisos, Cristalizado y Paneles de Pared en Santiago | SATERI',
    metaDescription: 'Instalación de pisos, pulido y cristalizado de mármol y granito, y paneles decorativos de pared en Santiago de los Caballeros. Evaluación gratis.',
    heroText: 'Instalamos pisos, pulimos y cristalizamos mármol y granito, y colocamos paneles decorativos de pared en Santiago de los Caballeros.',
    icon: GRUPOS.pisos.icon,
    imageUrl: '/assets/servicios/instalacion-pisos.jpg',
    services: tarjetas('pisos'),
    content: [
      'Un piso nuevo o recuperado y una pared con paneles cambian por completo cómo se ve una sala, una habitación o un negocio. Hacemos los tres trabajos: instalación de pisos de porcelanato, cerámica, vinil, SPC y laminado; pulido y cristalizado de mármol, granito y terrazo; y paneles decorativos de pared.',
      'En la evaluación gratis medimos, revisamos el piso o la pared que tiene y le decimos qué trabajo conviene. Para la instalación de pisos le decimos cuánto material comprar; los paneles decorativos los vendemos e instalamos.',
    ],
    faqs: [
      { q: '¿Venden el piso?', a: 'No, lo instalamos. Le decimos cuánto material comprar en la evaluación.' },
      { q: '¿El cristalizado sirve para porcelanato?', a: 'No. El cristalizado es para mármol, granito y terrazo.' },
      { q: '¿Venden los paneles de pared?', a: 'Sí. Vendemos e instalamos los paneles, con tiras LED si las quiere.' },
    ],
  },
  {
    slug: GRUPOS.agua.hubSlug,
    category: GRUPOS.agua.category,
    neutral: true,
    formService: 'Servicio General',
    title: 'Jacuzzis, Calentadores y Bombas de Calor en Santiago',
    metaTitle: 'Jacuzzis, Calentadores de Agua y Bombas de Calor en Santiago | SATERI',
    metaDescription: 'Instalación de jacuzzis, venta e instalación de calentadores de agua y bombas de calor para piscinas en Santiago de los Caballeros. Evaluación gratis.',
    heroText: 'Agua caliente para su casa, su piscina y su jacuzzi: calentadores de agua, bombas de calor e instalación de jacuzzis en Santiago de los Caballeros.',
    icon: GRUPOS.agua.icon,
    imageUrl: '/assets/servicios/bomba-calor.jpg',
    services: tarjetas('agua'),
    content: [
      'Agrupamos aquí los servicios de agua caliente: calentadores para las duchas y la cocina, bombas de calor para piscinas y jacuzzis, y la instalación del jacuzzi con su agua, desagüe y electricidad.',
      'Los tres dependen de lo mismo: una instalación eléctrica o de gas bien hecha y conexiones de agua sin fugas. En la evaluación gratis revisamos su casa y le recomendamos el equipo y la capacidad que necesita. Vendemos e instalamos calentadores y bombas de calor, y damos mantenimiento a las bombas de calor.',
    ],
    faqs: [
      { q: '¿Venden los equipos?', a: 'Vendemos e instalamos calentadores de agua y bombas de calor. Los jacuzzis no los vendemos; los instalamos.' },
      { q: '¿Dan mantenimiento a bombas de calor?', a: 'Sí, tanto a las que instalamos como a las que ya tiene.' },
    ],
  },
];

export function getHubBySlug(slug) {
  return HUBS.find((h) => h.slug === slug) || null;
}

export function getAllHubs() {
  return HUBS;
}

export function getAllHubSlugs() {
  return HUBS.map((h) => h.slug);
}
