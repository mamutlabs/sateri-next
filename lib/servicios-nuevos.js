/**
 * Servicios nuevos — una página por servicio a nivel Santiago.
 *
 * Fuente única de datos para:
 *   - las páginas /servicio/{slug}
 *   - los 3 grupos nuevos en /servicios/{hub} (lib/hub-data.js)
 *   - el sitemap (generate-sitemap.mjs) y el enlazado de la portada y el pie
 *
 * Regla de contenido: solo lo que el dueño confirmó (14 dic 2026).
 * Sin precios, plazos fijos ni marcas. La garantía de 90 días, los técnicos
 * certificados, el seguro y la respuesta en menos de 30 minutos (confirmados)
 * los muestra el bloque común TrustSignals.
 * Las imágenes son ilustrativas (generadas con IA): el texto alternativo
 * describe la escena y nunca dice que es un trabajo de SATERI.
 */

export const GRUPOS = {
  carpinteria: {
    hubSlug: 'carpinteria-en-melamina-en-santiago',
    category: 'Carpintería en melamina',
    icon: 'carpenter',
  },
  pisos: {
    hubSlug: 'pisos-y-paredes-en-santiago',
    category: 'Pisos y paredes',
    icon: 'grid_on',
  },
  agua: {
    hubSlug: 'jacuzzis-calentadores-y-bombas-de-calor-en-santiago',
    category: 'Jacuzzis, calentadores y bombas de calor',
    icon: 'hot_tub',
  },
  limpieza: {
    hubSlug: 'limpieza-profesional-en-santiago',
    category: 'Limpieza',
    icon: 'cleaning_services',
  },
};

const PASOS = [
  { icon: 'chat', title: 'Escríbanos', desc: 'Por WhatsApp o con el formulario. Cuéntenos qué necesita y en qué sector está.' },
  { icon: 'home_pin', title: 'Evaluación gratis', desc: 'Vamos a su casa, medimos y revisamos el lugar sin costo.' },
  { icon: 'request_quote', title: 'Cotización', desc: 'Le enviamos la cotización antes de empezar. Usted decide.' },
  { icon: 'task_alt', title: 'Trabajo y entrega', desc: 'Hacemos el trabajo, lo probamos con usted y dejamos el área limpia.' },
];

const SERVICIOS = [
  {
    slug: 'instalacion-de-calentadores-de-agua-en-santiago',
    grupo: 'agua',
    nombre: 'Instalación de calentadores de agua',
    icon: 'water_heater',
    imagen: '/assets/servicios/calentador-agua.jpg',
    imagenAlt: 'Técnico conectando las tuberías de agua fría y caliente de un calentador de agua eléctrico de tanque',
    metaTitle: 'Instalación de Calentadores de Agua en Santiago | SATERI',
    metaDescription: 'Venta e instalación de calentadores de agua eléctricos, de gas e instantáneos en Santiago de los Caballeros. Evaluación gratis en su casa.',
    heroText: 'Vendemos e instalamos calentadores de agua eléctricos, de gas e instantáneos en Santiago de los Caballeros. Primero evaluamos su casa, sin costo.',
    benefits: [
      'Evaluación gratis en su casa',
      'Venta e instalación del calentador',
      'Conexión eléctrica o de gas incluida en la instalación',
      'Cobertura en Santiago de los Caballeros',
    ],
    content: [
      '### Qué calentador conviene en su casa',
      'No todos los calentadores sirven para todas las casas. Un calentador eléctrico de tanque guarda agua caliente para varias duchas seguidas, pero necesita un circuito eléctrico propio con el calibre de cable correcto. Uno de gas calienta rápido y gasta menos electricidad, pero necesita una línea de gas segura y ventilación. Uno instantáneo ocupa poco espacio y calienta solo cuando abre la llave, pero exige más potencia en el momento de uso.',
      'En la evaluación gratis revisamos cuántas personas viven en la casa, cuántos baños usan agua caliente, cómo está la instalación eléctrica o de gas y dónde se puede colocar el equipo. Con eso le recomendamos el tipo y la capacidad, y le cotizamos el calentador con la instalación.',
      '### Por qué importa una buena instalación',
      'La mayoría de los problemas de un calentador nuevo vienen de la instalación: un breaker que se dispara porque el cable es muy fino, una fuga en una conexión mal sellada o una válvula de alivio que falta. Por eso conectamos el agua fría y caliente con sus llaves de paso, dejamos el circuito eléctrico con su protección o la conexión de gas revisada, y probamos el equipo con usted antes de irnos.',
    ],
    incluye: [
      'Visita de evaluación gratis: punto de instalación, presión de agua y circuito eléctrico o línea de gas',
      'Recomendación del tipo y capacidad según las personas y los baños de la casa',
      'Venta del calentador',
      'Instalación de conexiones de agua fría y caliente, válvulas y llave de paso',
      'Conexión eléctrica con breaker propio, o conexión a la línea de gas',
      'Prueba de funcionamiento y revisión de fugas',
      'Retiro del calentador viejo si usted lo pide',
    ],
    faqs: [
      { q: '¿Qué calentador me conviene, eléctrico o de gas?', a: 'Depende de cuántas personas viven en la casa, de la instalación eléctrica o de gas que tiene y del espacio disponible. Se lo decimos en la evaluación gratis, antes de que compre nada.' },
      { q: '¿Ustedes venden el calentador?', a: 'Sí. Vendemos e instalamos el calentador, y le cotizamos los dos juntos. Si usted ya lo compró, también se lo instalamos.' },
      { q: '¿Reparan calentadores?', a: 'Sí, también hacemos diagnóstico y reparación de calentadores de agua.' },
    ],
    related: ['bombas-de-calor-para-piscinas-y-jacuzzis-en-santiago', 'instalacion-de-jacuzzis-en-santiago'],
  },
  {
    slug: 'bombas-de-calor-para-piscinas-y-jacuzzis-en-santiago',
    grupo: 'agua',
    nombre: 'Bombas de calor para piscinas y jacuzzis',
    icon: 'heat_pump',
    imagen: '/assets/servicios/bomba-calor.jpg',
    imagenAlt: 'Técnico conectando tubería de PVC entre una bomba de calor y el filtro de una piscina residencial',
    metaTitle: 'Bombas de Calor para Piscinas y Jacuzzis en Santiago | SATERI',
    metaDescription: 'Venta, instalación y mantenimiento de bombas de calor para piscinas y jacuzzis en Santiago de los Caballeros. Calculamos la capacidad que necesita. Evaluación gratis.',
    heroText: 'Vendemos, instalamos y damos mantenimiento a bombas de calor para piscinas y jacuzzis en Santiago de los Caballeros. Calculamos la capacidad correcta en una evaluación gratis.',
    benefits: [
      'Evaluación gratis en su casa',
      'Venta, instalación y mantenimiento',
      'Cálculo de capacidad según su piscina o jacuzzi',
      'Cobertura en Santiago de los Caballeros',
    ],
    content: [
      '### Cómo funciona una bomba de calor',
      'Una bomba de calor toma el calor del aire y lo pasa al agua de la piscina o el jacuzzi. Funciona como un aire acondicionado al revés: con poca electricidad mueve mucho calor. En el clima de Santiago, donde el aire se mantiene templado casi todo el año, es una de las formas más eficientes de mantener el agua a una temperatura agradable.',
      '### Por qué el tamaño correcto importa',
      'Una bomba muy pequeña trabaja todo el día y nunca llega a la temperatura que usted quiere. Una muy grande cuesta más de lo necesario. Para calcularla tomamos en cuenta los metros cúbicos de agua, si la piscina está techada o al aire libre, si tiene cobertor y la temperatura que usted quiere. Con ese cálculo le cotizamos el equipo y la instalación.',
      'La bomba se conecta al sistema de filtración que ya tiene la piscina, con su circuito eléctrico y protección. Después de instalarla le enseñamos a programarla, y podemos darle mantenimiento para que siga calentando bien con los años.',
    ],
    incluye: [
      'Evaluación gratis: volumen de agua, ubicación del equipo y circuito eléctrico disponible',
      'Cálculo de la capacidad según el tamaño de la piscina o el jacuzzi',
      'Venta del equipo',
      'Instalación hidráulica al sistema de filtración existente',
      'Conexión eléctrica con su protección',
      'Puesta en marcha y explicación de uso',
      'Mantenimiento de la bomba de calor',
    ],
    faqs: [
      { q: '¿Qué tamaño de bomba de calor necesito?', a: 'Depende de los metros cúbicos de agua, de si la piscina está techada o al aire libre y de la temperatura que quiere. Lo calculamos en la evaluación gratis.' },
      { q: '¿Puedo instalarla en una piscina que ya existe?', a: 'Sí. Se conecta al sistema de filtración que ya tiene la piscina.' },
      { q: '¿Le dan mantenimiento?', a: 'Sí. Damos mantenimiento a las bombas de calor, tanto a las que instalamos como a las que ya tiene.' },
    ],
    related: ['instalacion-de-jacuzzis-en-santiago', 'instalacion-de-calentadores-de-agua-en-santiago'],
  },
  {
    slug: 'instalacion-de-jacuzzis-en-santiago',
    grupo: 'agua',
    nombre: 'Instalación de jacuzzis',
    icon: 'hot_tub',
    imagen: '/assets/servicios/jacuzzi.jpg',
    imagenAlt: 'Técnico conectando la tubería y el motor de hidromasaje de un jacuzzi en una terraza techada',
    metaTitle: 'Instalación de Jacuzzis en Santiago de los Caballeros | SATERI',
    metaDescription: 'Instalamos jacuzzis interiores y exteriores en Santiago: conexión de agua, desagüe y electricidad. Evaluación gratis del lugar antes de instalar.',
    heroText: 'Instalamos jacuzzis interiores y exteriores en Santiago de los Caballeros: agua, desagüe y electricidad. Revisamos el lugar gratis antes de instalar.',
    benefits: [
      'Evaluación gratis del lugar',
      'Agua, desagüe y electricidad en un solo servicio',
      'Bomba de calor opcional para calentar el agua',
      'Cobertura en Santiago de los Caballeros',
    ],
    content: [
      '### Lo que hay que revisar antes de instalar un jacuzzi',
      'Un jacuzzi lleno pesa mucho: el agua, la estructura y las personas pueden sumar más de una tonelada. Antes de instalarlo revisamos que el piso o la losa lo aguanten, que haya un desagüe cerca para vaciarlo, que el lugar tenga acceso para el mantenimiento del motor y que se pueda llevar un circuito eléctrico dedicado.',
      'Si todavía no ha comprado el jacuzzi, le decimos qué medidas y qué consumo eléctrico tiene que revisar para que la instalación sea posible en su casa. Así evita comprar un equipo que no cabe o que su instalación eléctrica no soporta.',
      '### Agua caliente sin depender de resistencias',
      'Muchos jacuzzis traen una resistencia eléctrica para calentar el agua, que gasta bastante. Si quiere el agua caliente con menos consumo, vendemos e instalamos bombas de calor que se conectan al mismo sistema.',
    ],
    incluye: [
      'Evaluación gratis del lugar: espacio, piso, desagüe y circuito eléctrico',
      'Conexiones de agua y desagüe',
      'Circuito eléctrico dedicado con su protección',
      'Instalación de bomba de calor si usted la quiere',
      'Prueba de llenado y del motor de hidromasaje, y revisión de fugas',
    ],
    faqs: [
      { q: '¿Venden el jacuzzi?', a: 'No, lo instalamos. Si todavía no lo ha comprado, le decimos qué revisar antes para que la instalación sea posible en su casa.' },
      { q: '¿Hace falta preparar el piso?', a: 'Un jacuzzi lleno pesa mucho. Revisamos el lugar en la evaluación gratis y le decimos si hay que reforzar.' },
      { q: '¿Lo pueden calentar?', a: 'Sí. Vendemos e instalamos bombas de calor para jacuzzis.' },
    ],
    related: ['bombas-de-calor-para-piscinas-y-jacuzzis-en-santiago', 'instalacion-de-calentadores-de-agua-en-santiago'],
  },
  {
    slug: 'closets-a-la-medida-en-santiago',
    grupo: 'carpinteria',
    nombre: 'Closets a la medida',
    icon: 'door_sliding',
    imagen: '/assets/servicios/closet-medida.jpg',
    imagenAlt: 'Carpintero ajustando la bisagra de un closet a la medida en melamina color madera clara',
    metaTitle: 'Closets a la Medida en Santiago de los Caballeros | SATERI',
    metaDescription: 'Diseño, fabricación e instalación de closets a la medida y walk-in closets en melamina en Santiago. Medición y evaluación gratis en su casa.',
    heroText: 'Diseñamos, fabricamos e instalamos closets a la medida y walk-in closets en melamina en Santiago de los Caballeros. Medimos su espacio gratis.',
    benefits: [
      'Medición y evaluación gratis',
      'Diseño según lo que necesita guardar',
      'Closets de pared y walk-in closets',
      'Cobertura en Santiago de los Caballeros',
    ],
    content: [
      '### Un closet pensado para lo que usted guarda',
      'Un closet a la medida aprovecha cada centímetro de la pared, de piso a techo. Antes de diseñarlo le preguntamos qué necesita guardar: ropa larga, camisas, zapatos, carteras, ropa de cama o maletas. Con eso definimos cuántos tramos de colgar, cuántas gavetas, repisas y zapateras lleva, y a qué altura va cada cosa.',
      'Si tiene una habitación o un espacio libre, también hacemos walk-in closets: un vestidor abierto con módulos a uno o varios lados.',
      '### Melamina para el clima de Santiago',
      'La melamina es un tablero cubierto con una lámina resistente a rayones, fácil de limpiar y disponible en muchos colores y acabados de madera. En paredes que reciben humedad o en cuartos poco ventilados recomendamos melamina resistente a la humedad, que aguanta mejor el clima de la ciudad.',
    ],
    incluye: [
      'Visita gratis para medir y conocer lo que necesita guardar',
      'Diseño con tramos, gavetas, colgadores y zapateras',
      'Elección de color y acabado de la melamina',
      'Fabricación e instalación',
      'Herrajes: bisagras, correderas y tiradores',
      'Limpieza del área al terminar',
    ],
    faqs: [
      { q: '¿En cuánto tiempo está listo?', a: 'Depende del tamaño y del diseño. Se lo indicamos en la cotización.' },
      { q: '¿Hacen walk-in closets?', a: 'Sí. Diseñamos e instalamos walk-in closets con módulos a la medida del espacio.' },
      { q: '¿La melamina aguanta la humedad?', a: 'Existe melamina resistente a la humedad. La recomendamos cuando el closet va en una pared expuesta o en un cuarto poco ventilado.' },
    ],
    related: ['cocinas-y-muebles-en-melamina-en-santiago', 'instalacion-de-paneles-decorativos-de-pared-en-santiago'],
  },
  {
    slug: 'cocinas-y-muebles-en-melamina-en-santiago',
    grupo: 'carpinteria',
    nombre: 'Cocinas, muebles y topes en melamina',
    icon: 'countertops',
    imagen: '/assets/servicios/cocina-melamina.jpg',
    imagenAlt: 'Instalador nivelando un gabinete de una cocina modular en melamina blanca y gris',
    metaTitle: 'Cocinas, Muebles y Topes en Melamina en Santiago | SATERI',
    metaDescription: 'Cocinas modulares, muebles y topes en melamina a la medida en Santiago de los Caballeros. También cambiamos solo las puertas. Evaluación gratis.',
    heroText: 'Cocinas modulares, muebles y topes en melamina a la medida en Santiago de los Caballeros. También renovamos solo las puertas de su cocina.',
    benefits: [
      'Medición y evaluación gratis',
      'Cocinas, muebles y topes a la medida',
      'Cambio de puertas sin cambiar toda la cocina',
      'Plomería y electricidad de la cocina en el mismo servicio',
    ],
    content: [
      '### Cocinas modulares a la medida',
      'Diseñamos la cocina según el espacio y la forma en que usted cocina: gabinetes bajos para ollas y gavetas, gabinetes altos, alacenas y despensas. Medimos la pared, ubicamos fregadero, estufa y nevera, y dejamos espacio para los electrodomésticos que ya tiene o piensa comprar.',
      'Si su cocina está en buen estado pero se ve vieja, no siempre hay que cambiarla completa. Podemos cambiar solo las puertas y los tiradores, que es donde más se nota el desgaste.',
      '### Muebles para toda la casa',
      'Con la misma melamina hacemos centros de TV, escritorios, libreros, muebles de baño y topes. En las zonas de agua, como debajo del fregadero o en el baño, usamos melamina resistente a la humedad.',
      'Como SATERI también hace plomería y electricidad, podemos mover el fregadero, agregar tomacorrientes o instalar la campana en el mismo trabajo, sin coordinar con otros técnicos.',
    ],
    incluye: [
      'Visita gratis para medir el espacio',
      'Diseño de gabinetes altos y bajos, alacenas y despensas',
      'Muebles a la medida: centros de TV, escritorios, libreros y muebles de baño',
      'Topes en melamina',
      'Cambio de puertas y tiradores de cocinas existentes',
      'Fabricación, instalación y herrajes',
      'Plomería y electricidad de la cocina, que SATERI también hace',
    ],
    faqs: [
      { q: '¿Puedo cambiar solo las puertas de mi cocina?', a: 'Sí. Si los gabinetes están en buen estado, cambiamos solo las puertas y los tiradores.' },
      { q: '¿La melamina sirve debajo del fregadero?', a: 'Usamos melamina resistente a la humedad en las zonas de agua, como debajo del fregadero y en los baños.' },
      { q: '¿También hacen la plomería de la cocina?', a: 'Sí. Plomería y electricidad son servicios de SATERI, así que se pueden hacer en el mismo trabajo.' },
    ],
    related: ['closets-a-la-medida-en-santiago', 'instalacion-de-paneles-decorativos-de-pared-en-santiago'],
  },
  {
    slug: 'limpieza-de-casas-y-apartamentos-en-santiago',
    grupo: 'limpieza',
    nombre: 'Limpieza de casas y apartamentos',
    icon: 'mop',
    imagen: '/assets/servicios/limpieza-casa.jpg',
    imagenAlt: 'Persona de limpieza con guantes limpiando el piso de un apartamento luminoso',
    metaTitle: 'Limpieza de Casas y Apartamentos en Santiago | SATERI',
    metaDescription: 'Limpieza profesional de casas y apartamentos en Santiago: general, profunda, de mudanza, después de remodelación y para alquiler a corto plazo. Planes semanales o quincenales.',
    heroText: 'Limpieza profesional de casas y apartamentos en Santiago de los Caballeros: una vez o con plan semanal o quincenal. Llevamos el equipo y los productos.',
    benefits: [
      'Cotización gratis',
      'Planes semanales o quincenales',
      'Equipo y productos de limpieza incluidos',
      'Apartamentos de alquiler a corto plazo',
    ],
    content: [
      '### Una limpieza para cada necesidad',
      'La limpieza general mantiene la casa al día: pisos, baños, cocina, polvo y superficies. La limpieza profunda llega a donde no se limpia cada semana: detrás de los muebles, dentro de los gabinetes, ventanas, puertas y rodapiés. La limpieza de mudanza deja la casa lista para entregar o para entrar a vivir, y la limpieza después de remodelación quita el polvo de construcción, los restos de pintura y de mezcla.',
      'Si alquila su apartamento a corto plazo, limpiamos entre una reserva y la siguiente para que el próximo huésped lo encuentre listo.',
      '### Planes fijos',
      'Puede pedir una limpieza una sola vez o tener un plan fijo semanal o quincenal, siempre el mismo día de la semana. Para cada servicio el cliente o una persona de su confianza debe estar en la casa.',
      'Si además necesita limpiar muebles y colchones, o pulir y cristalizar los pisos, lo hacemos en la misma visita o en una visita coordinada.',
    ],
    incluye: [
      'Limpieza general: pisos, baños, cocina, polvo y superficies',
      'Limpieza profunda: detrás de muebles, dentro de gabinetes, ventanas y puertas',
      'Limpieza de mudanza, de entrada o salida',
      'Limpieza después de construcción o remodelación',
      'Limpieza de apartamentos de alquiler a corto plazo',
      'Limpieza de muebles y colchones',
      'Equipo y productos de limpieza incluidos',
    ],
    faqs: [
      { q: '¿Tienen servicio fijo semanal o quincenal?', a: 'Sí. Puede tener un plan semanal o quincenal, o pedir una limpieza una sola vez.' },
      { q: '¿Tengo que estar en la casa?', a: 'Sí. Durante el servicio el cliente o una persona de su confianza debe estar en la casa.' },
      { q: '¿Limpian apartamentos de alquiler a corto plazo?', a: 'Sí. Limpiamos entre una reserva y la siguiente.' },
    ],
    related: ['pulido-de-pisos-en-santiago', 'lavanderia-a-domicilio-en-santiago'],
  },
  {
    slug: 'instalacion-de-pisos-en-santiago',
    grupo: 'pisos',
    nombre: 'Instalación de pisos',
    icon: 'grid_view',
    imagen: '/assets/servicios/instalacion-pisos.jpg',
    imagenAlt: 'Instalador colocando porcelanato gris claro con niveladores en una sala vacía',
    metaTitle: 'Instalación de Pisos en Santiago de los Caballeros | SATERI',
    metaDescription: 'Instalación de pisos de porcelanato, cerámica, vinil, SPC y laminado en Santiago de los Caballeros. Usted compra el piso, nosotros lo instalamos. Evaluación gratis.',
    heroText: 'Instalamos pisos de porcelanato, cerámica, vinil, SPC y laminado en Santiago de los Caballeros. Le decimos cuánto material comprar y lo instalamos.',
    benefits: [
      'Evaluación y medición gratis',
      'Cálculo del material que debe comprar',
      'Porcelanato, cerámica, vinil, SPC y laminado',
      'Cobertura en Santiago de los Caballeros',
    ],
    content: [
      '### Antes de comprar el piso',
      'Nosotros instalamos; el piso lo compra usted en la tienda que prefiera. Para que no le falte ni le sobre, en la evaluación gratis medimos el área y le decimos cuánto material comprar, incluyendo el desperdicio de los cortes. También revisamos el piso que tiene ahora: si está desnivelado, suelto o con humedad, hay que corregirlo antes.',
      '### Cada piso se instala distinto',
      'El porcelanato y la cerámica se pegan con mezcla y necesitan niveladores para que las piezas grandes queden parejas. El vinil, el SPC y el laminado son pisos flotantes o adheridos que necesitan una base plana y seca. Elegimos el método según el material y el lugar: no es lo mismo una sala que un baño o una terraza.',
      'Al terminar colocamos zócalos y terminaciones, y dejamos el área limpia. Si después quiere recuperar el brillo de un piso de mármol o granito, también hacemos pulido y cristalizado.',
    ],
    incluye: [
      'Evaluación gratis: medición y revisión del piso existente',
      'Cálculo del material a comprar, con su desperdicio',
      'Retiro del piso viejo si hace falta',
      'Nivelación de la superficie',
      'Instalación del piso, cortes, zócalos y terminaciones',
      'Limpieza al terminar',
    ],
    faqs: [
      { q: '¿Ustedes venden el piso?', a: 'No. Usted compra el piso en la tienda que prefiera y nosotros lo instalamos. En la evaluación le decimos cuánto material comprar.' },
      { q: '¿Se puede poner piso nuevo encima del viejo?', a: 'A veces sí, según el tipo de piso y el nivel. Lo revisamos en la evaluación gratis.' },
      { q: '¿Hacen también pulido y cristalizado?', a: 'Sí, en pisos de mármol, granito y terrazo.' },
    ],
    related: ['pulido-de-pisos-en-santiago', 'instalacion-de-paneles-decorativos-de-pared-en-santiago'],
  },
  {
    // Misma URL que la página de pulido que ya existe: se amplía con cristalizado.
    slug: 'pulido-de-pisos-en-santiago',
    grupo: 'pisos',
    nombre: 'Pulido y cristalizado de pisos',
    icon: 'auto_awesome',
    imagen: '/assets/servicios/cristalizado-pisos.jpg',
    imagenAlt: 'Máquina pulidora trabajando sobre un piso de mármol beige brillante en un pasillo',
    metaTitle: 'Pulido y Cristalizado de Pisos en Santiago de los Caballeros | SATERI',
    metaDescription: 'Pulido, brillado y cristalizado de pisos de mármol, granito y terrazo en Santiago de los Caballeros. Evaluación gratis del piso.',
    heroText: 'Pulimos y cristalizamos pisos de mármol, granito y terrazo en Santiago de los Caballeros. Revisamos su piso gratis y le decimos qué necesita.',
    benefits: [
      'Evaluación gratis del piso',
      'Mármol, granito y terrazo',
      'Protección de muebles y paredes durante el trabajo',
      'Cobertura en Santiago de los Caballeros',
    ],
    content: [
      '### Pulir y cristalizar no es lo mismo',
      'Pulir desgasta una capa muy fina de la piedra con discos abrasivos para quitar rayones, manchas y zonas opacas. Cristalizar aplica un producto que reacciona con la superficie de la piedra y le da brillo y una capa de protección. Un piso muy rayado necesita las dos cosas; un piso en buen estado que solo perdió el brillo puede necesitar solo cristalizado.',
      'El proceso de pulido va por etapas: un desbaste para nivelar, un pulido intermedio para suavizar y un pulido fino para preparar la superficie. Después se cristaliza para sellar y proteger.',
      '### Qué pisos se pueden cristalizar',
      'Trabajamos el cristalizado en mármol, granito y terrazo. No sirve para porcelanato ni cerámica, que tienen otro tipo de superficie. En la evaluación gratis revisamos el tipo de piso y su estado, y le decimos qué tratamiento conviene.',
      'Cada cuánto volver a cristalizar depende del uso: una entrada o un pasillo con mucho tránsito lo necesita antes que una habitación. Se lo recomendamos según su caso.',
    ],
    incluye: [
      'Evaluación gratis del tipo de piso y su estado',
      'Limpieza profunda previa',
      'Pulido para quitar rayones y manchas, cuando hace falta',
      'Cristalizado para dar brillo y proteger la superficie',
      'Protección de muebles y paredes durante el trabajo',
    ],
    faqs: [
      { q: '¿Qué diferencia hay entre pulir y cristalizar?', a: 'Pulir desgasta la superficie para quitar rayones y manchas; cristalizar da brillo y una capa de protección. Muchos pisos necesitan las dos cosas.' },
      { q: '¿Cada cuánto se cristaliza?', a: 'Depende del uso del área. Se lo recomendamos según su caso.' },
      { q: '¿Sirve para porcelanato?', a: 'No. El cristalizado es para mármol, granito y terrazo. El porcelanato y la cerámica tienen otro tipo de superficie.' },
    ],
    related: ['instalacion-de-pisos-en-santiago', 'limpieza-de-casas-y-apartamentos-en-santiago'],
  },
  {
    slug: 'instalacion-de-paneles-decorativos-de-pared-en-santiago',
    grupo: 'pisos',
    nombre: 'Paneles decorativos de pared',
    icon: 'view_week',
    imagen: '/assets/servicios/paneles-pared.jpg',
    imagenAlt: 'Instalador colocando paneles decorativos de listones de madera detrás de un televisor',
    metaTitle: 'Paneles Decorativos de Pared en Santiago: Venta e Instalación | SATERI',
    metaDescription: 'Venta e instalación de paneles decorativos de pared en PVC, WPC y 3D en Santiago, con tiras LED si las quiere. Para salas, habitaciones y negocios. Evaluación gratis.',
    heroText: 'Vendemos e instalamos paneles decorativos de pared en PVC, WPC y 3D en Santiago de los Caballeros, con tiras LED si las quiere.',
    benefits: [
      'Evaluación gratis de la pared',
      'Venta e instalación de los paneles',
      'Tiras LED opcionales',
      'Para salas, habitaciones y negocios',
    ],
    content: [
      '### Qué panel conviene para su pared',
      'Los paneles de PVC son livianos, no les afecta el agua y sirven para baños y zonas húmedas. Los de WPC, una mezcla de fibra de madera y plástico, se ven como madera y son los más usados en salas y detrás del televisor. Los paneles 3D crean relieve y sombras, y se pueden pintar del color que quiera.',
      'En la evaluación gratis medimos la pared, revisamos que esté firme y sin humedad, y le recomendamos el tipo de panel según el espacio. Le cotizamos los paneles y la instalación juntos.',
      '### Instalación con buenas terminaciones',
      'Lo que más se nota de un panel es cómo terminan los bordes y las esquinas. Por eso usamos esquineros y remates, cortamos alrededor de tomacorrientes e interruptores y dejamos las uniones alineadas. Si quiere iluminación indirecta, instalamos tiras LED detrás o entre los paneles.',
    ],
    incluye: [
      'Evaluación gratis: medición y revisión de la pared',
      'Asesoría sobre el tipo de panel según el espacio y la humedad',
      'Venta de los paneles',
      'Instalación con terminaciones y esquineros',
      'Instalación de tiras LED si las quiere',
      'Limpieza al terminar',
    ],
    faqs: [
      { q: '¿Ustedes venden los paneles?', a: 'Sí. Vendemos e instalamos los paneles, y le cotizamos los dos juntos.' },
      { q: '¿Se pueden poner en el baño?', a: 'Hay paneles para zonas húmedas, como los de PVC. Se lo indicamos en la evaluación.' },
      { q: '¿Hay que quitar la pintura vieja?', a: 'Normalmente no, pero la pared tiene que estar firme y sin humedad.' },
    ],
    related: ['instalacion-de-pisos-en-santiago', 'cocinas-y-muebles-en-melamina-en-santiago'],
  },
];

const BY_SLUG = Object.fromEntries(SERVICIOS.map((s) => [s.slug, s]));

/** Nombre corto de una página enlazada que no es de este archivo. */
const NOMBRES_EXTERNOS = {
  'lavanderia-a-domicilio-en-santiago': 'Lavandería a domicilio',
};

function nombreDe(slug) {
  return BY_SLUG[slug]?.nombre || NOMBRES_EXTERNOS[slug] || null;
}

export function getAllServiciosNuevosSlugs() {
  return SERVICIOS.map((s) => s.slug);
}

export function getServiciosDeGrupo(grupo) {
  return SERVICIOS.filter((s) => s.grupo === grupo);
}

/**
 * Devuelve el documento en el mismo formato que usan las demás páginas
 * (/servicio/[slug]) más los campos propios: incluye, pasos, imagen visible
 * y enlaces relacionados. `neutral: true` le dice a la página que no muestre
 * los bloques con promesas que no están confirmadas para estos servicios.
 */
export function getServicioNuevo(slug) {
  const s = BY_SLUG[slug];
  if (!s) return null;
  const grupo = GRUPOS[s.grupo];
  return {
    id: s.slug,
    slug: s.slug,
    status: 'published',
    neutral: true,
    serviceCategory: grupo.category,
    hubSlug: grupo.hubSlug,
    h1: `${s.nombre} en Santiago de los Caballeros`,
    nombre: s.nombre,
    metaTitle: s.metaTitle,
    metaDescription: s.metaDescription,
    heroText: s.heroText,
    benefits: s.benefits,
    content: s.content.join('\n'),
    imageUrl: s.imagen,
    imageAlt: s.imagenAlt,
    incluye: s.incluye,
    pasos: PASOS,
    faqs: s.faqs,
    related: s.related
      .map((r) => ({ slug: r, nombre: nombreDe(r) }))
      .filter((r) => r.nombre),
  };
}
