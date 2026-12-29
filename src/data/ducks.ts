export type EraKey = 'todas' | 'prehistoria' | 'antiguedad' | 'moderna' | 'cultura';

const basePath = import.meta.env.BASE_URL.replace(/\/$/, '');
export const withBase = (path: string) => `${basePath}/${path.replace(/^\//, '')}`;

export interface TimelineEvent {
  year: string;
  era: Exclude<EraKey, 'todas'>;
  eraLabel: string;
  title: string;
  subtitle: string;
  description: string;
  fact: string;
  location: string;
}

export interface DuckBreed {
  id: string;
  name: string;
  scientificName: string;
  origin: string;
  era: string;
  image: string;
  imageAlt: string;
  summary: string;
  traits: string[];
  wingspan: string;
  weight: string;
  habitat: string;
}

export interface FactCard {
  number: string;
  title: string;
  summary: string;
  detail: string;
  metric: string;
  metricLabel: string;
}

export const HERO_STATS = [
  { value: '~68 Ma', label: 'Primeros fósiles conocidos' },
  { value: '150+', label: 'Especies de anátidos vivos' },
  { value: '2.000+', label: 'Años de domesticación' },
  { value: '28.800', label: 'Patitos en el viaje de 1992' },
];

export const ERA_FILTERS: { key: EraKey; label: string }[] = [
  { key: 'todas', label: 'Todas las eras' },
  { key: 'prehistoria', label: 'Prehistoria' },
  { key: 'antiguedad', label: 'Antigüedad' },
  { key: 'moderna', label: 'Era Moderna' },
  { key: 'cultura', label: 'Cultura y Ciencia' },
];

export const TIMELINE_EVENTS: TimelineEvent[] = [
  {
    year: '~68 Ma',
    era: 'prehistoria',
    eraLabel: 'Prehistoria',
    title: 'Vegavis iaai, el abuelo cretácico',
    subtitle: 'Cretácico Superior · Antártida',
    description:
      'Mientras los dinosaurios no aviares caminaban sobre la Tierra, una ave acuática emparentada con los patos modernos ya surcaba las aguas templadas de la Antártida. Su esqueleto fosilizado conservó la siringe —el órgano vocal aviar— más antigua registrada por la ciencia.',
    fact: 'Un estudio publicado en Nature (2016) indicó que Vegavis ya podía emitir sonidos similares a graznidos o llamados nasales.',
    location: 'Isla Vega, Antártida',
  },
  {
    year: '~1350 a. C.',
    era: 'antiguedad',
    eraLabel: 'Antigüedad',
    title: 'Pintados en las tumbas del Nilo',
    subtitle: 'Imperio Nuevo · Antiguo Egipto',
    description:
      'Las marismas del Nilo bullían de aves acuáticas migratorias. En frescos célebres de Tebas —como la tumba de Nebamún—, los patos aparecen retratados con una precisión anatómica asombrosa, símbolo de abundancia, caza noble y renacimiento.',
    fact: 'Los antiguos egipcios no solo los cazaban con palos arrojadizos: también engordaban patos en corrales junto a los templos.',
    location: 'Tebas, Egipto',
  },
  {
    year: '~500 a. C.',
    era: 'antiguedad',
    eraLabel: 'Antigüedad',
    title: 'Domesticación en los arrozales de Asia',
    subtitle: 'Dinastías Zhou y Han · China',
    description:
      'En el valle del río Yangtsé nació una alianza brillante: los agricultores comenzaron a domesticar al ánade real (Anas platyrhynchos). Los patos controlaban plagas de insectos y caracoles en los arrozales mientras fertilizaban el agua de manera natural.',
    fact: 'De esta domesticación milenaria derivan prácticamente todas las razas modernas de pato doméstico, salvo el pato criollo (Cairina moschata).',
    location: 'Valle del Yangtsé, China',
  },
  {
    year: 'Siglo XVIII–XIX',
    era: 'moderna',
    eraLabel: 'Era Moderna',
    title: 'La era de las razas clásicas',
    subtitle: 'De Pekín y Java al mundo',
    description:
      'Comerciantes y criadores consolidaron variedades extraordinarias: el robusto Pato Pekín viajó de China a Estados Unidos en 1873; el ágil Corredor Indio sorprendió en Europa por su caminar erguido casi de pingüino; y en Francia se perfeccionó el elegante Pato de Ruán.',
    fact: 'Algunos ejemplares de Corredor Indio eran capaces de poner más de 250 huevos al año, ganándose el apodo de "máquinas de puesta".',
    location: 'Asia, Europa y América',
  },
  {
    year: '1934 – 1937',
    era: 'cultura',
    eraLabel: 'Cultura y Ciencia',
    title: 'Estrellas de la animación',
    subtitle: 'Nacen dos íconos inmortales',
    description:
      'En 1934 debutó el Pato Donald en The Wise Little Hen; apenas tres años después, en 1937, apareció el irreverente Pato Lucas en Porky’s Duck Hunt. Ninguna otra ave acuática había logrado tal protagonismo en la imaginación global.',
    fact: 'Desde entonces, el temperamento cascarrabias y expresivo del pato animado se convirtió en uno de los arquetipos más queridos del humor.',
    location: 'Hollywood, EE. UU.',
  },
  {
    year: '1949',
    era: 'cultura',
    eraLabel: 'Cultura y Ciencia',
    title: 'La patente del patito de goma',
    subtitle: 'Un objeto cotidiano convertido en ícono pop',
    description:
      'El escultor ruso-estadounidense Peter Ganine diseñó y patentó el clásico patito amarillo de vinilo sin agujeros, concebido para flotar siempre erguido en la bañera. Vendió más de 50 millones de unidades y se volvió un símbolo universal de la infancia.',
    fact: 'Décadas más tarde, en programación, el "Rubber Duck Debugging" adoptó al patito como compañero ideal para detectar errores de código.',
    location: 'Los Ángeles, EE. UU.',
  },
  {
    year: '1992',
    era: 'cultura',
    eraLabel: 'Cultura y Ciencia',
    title: 'Los náufragos que mapearon los océanos',
    subtitle: 'El accidente de los Friendly Floatees',
    description:
      'Una tormenta en el Pacífico Norte arrojó por la borda un contenedor con 28.800 juguetes de baño (incluidos miles de patos amarillos). El oceanógrafo Curtis Ebbesmeyer rastreó sus apariciones desde Alaska hasta Escocia y reveló con precisión la velocidad de las corrientes marinas.',
    fact: 'Varios patos quedaron atrapados en el hielo del Ártico y tardaron más de una década en cruzar hasta las costas del Atlántico Norte.',
    location: 'Océano Pacífico Norte',
  },
  {
    year: 'Hoy',
    era: 'moderna',
    eraLabel: 'Era Moderna',
    title: 'Centinelas de los humedales',
    subtitle: 'Ciencia, migración y biomimética',
    description:
      'Actualmente los patos son indicadores vitales de la salud de ríos, lagunas y humedales. Sus vuelos en formación en V reducen la resistencia aerodinámica y sus plumas superhidrofóbicas inspiran recubrimientos impermeables de nueva generación.',
    fact: 'Un ánade real en migración puede mantener velocidades de crucero de 80 a 90 km/h y recorrer más de 1.000 km en un solo día con viento a favor.',
    location: 'Todo el planeta',
  },
];

export const DUCK_BREEDS: DuckBreed[] = [
  {
    id: 'mandarin',
    name: 'Pato Mandarín',
    scientificName: 'Aix galericulata',
    origin: 'Asia Oriental',
    era: 'Celebrado en el arte chino desde hace siglos',
    image: withBase('images/mandarin-duck.jpg'),
    imageAlt: 'Pato mandarín de plumaje colorido nadando sobre agua verde esmeralda con reflejos dorados',
    summary:
      'Considerado por muchos naturalistas como el pato más vistoso del mundo. En China y Corea simboliza la fidelidad y el afecto duradero en pareja.',
    traits: ['Plumaje nupcial geométrico', 'Anida en huecos de árboles', 'Símbolo artístico clásico'],
    wingspan: '65 – 75 cm',
    weight: '0,4 – 0,7 kg',
    habitat: 'Bosques ribereños y lagos tranquilos',
  },
  {
    id: 'pekin',
    name: 'Pato Pekín',
    scientificName: 'Anas platyrhynchos domesticus',
    origin: 'China (exportado en 1873)',
    era: 'Consolidado durante las dinastías imperiales',
    image: withBase('images/pekin-duck.jpg'),
    imageAlt: 'Grupo de patos Pekín blancos descansando junto a la orilla de un estanque con musgo y juncos',
    summary:
      'De plumaje blanco marfil y pico anaranjado brillante, descendió directamente del ánade real. Su carácter dócil y adaptabilidad lo llevaron a granjas y parques de todo el globo.',
    traits: ['Plumaje blanco uniforme', 'Gran porte y docilidad', 'Crecimiento ágil'],
    wingspan: 'No suele volar',
    weight: '3,5 – 4,5 kg',
    habitat: 'Estanques, granjas y jardines con agua',
  },
  {
    id: 'runner',
    name: 'Pato Corredor Indio',
    scientificName: 'Anas platyrhynchos domesticus',
    origin: 'Sudeste Asiático (Java / Bali)',
    era: 'Documentado en Europa en el siglo XIX',
    image: withBase('images/runner-duck.jpg'),
    imageAlt: 'Pareja de patos corredores indios de postura erguida caminando sobre un sendero con musgo',
    summary:
      'Inconfundible por caminar casi completamente vertical, como un pequeño pingüino de jardín. No camina contoneándose: literalmente trota en busca de babosas e insectos.',
    traits: ['Postura erguida única', 'Excelente controlador de plagas', 'Temperamento curioso'],
    wingspan: 'No vuela habitualmente',
    weight: '1,4 – 2,2 kg',
    habitat: 'Praderas húmedas y huertos',
  },
  {
    id: 'floatee',
    name: 'El Patito Navegante',
    scientificName: 'Cultura Popular · 1949 / 1992',
    origin: 'Los Ángeles → Pacífico Norte',
    era: 'Ícono del diseño industrial y la oceanografía',
    image: withBase('images/rubber-duck.jpg'),
    imageAlt: 'Patito de goma amarillo clásico flotando sobre agua oscura junto a una brújula de bronce antigua',
    summary:
      'De juguete patentado por Peter Ganine a herramienta científica inesperada: los patitos amarillos que cayeron al mar en 1992 enseñaron al mundo cómo se mueven los océanos.',
    traits: ['Flotación estable sin agujero', '28.800 juguetes en 1992', 'Amuleto de programadores'],
    wingspan: 'Hidrodinámica pura',
    weight: '~45 g',
    habitat: 'Bañeras, escritorios y corrientes marinas',
  },
];

export const CURIOSITY_FACTS: FactCard[] = [
  {
    number: '01',
    title: 'Impermeables por diseño natural',
    summary: 'Un pato puede pasar horas bajo la lluvia helada sin empaparse.',
    detail:
      'En la base de su cola poseen la glándula uropigial, que produce un aceite ceroso. Con el pico, lo esparcen pluma por pluma como un barniz invisible que repele el agua y conserva el aire aislante.',
    metric: '100%',
    metricLabel: 'Repelencia al agua',
  },
  {
    number: '02',
    title: 'Duermen con un ojo abierto',
    summary: 'Sueño unihemisférico para vigilar al grupo en todo momento.',
    detail:
      'Cuando una bandada descansa en fila, los patos de los extremos mantienen dormido solo un hemisferio cerebral; el otro sigue alerta con un ojo abierto hacia el exterior por si aparece un depredador.',
    metric: '50%',
    metricLabel: 'Cerebro en vigilia',
  },
  {
    number: '03',
    title: 'El mito del "cuac" sin eco',
    summary: 'Durante años se repitió que el graznido no producía eco. Falso.',
    detail:
      'En 2003, el acústico Trevor Cox (Universidad de Salford) grabó a una pata llamada Daisy en una cámara reverberante y bajo el Puente de Londres: sí hay eco, solo que el oído humano lo confunde con el final natural del graznido.',
    metric: '2003',
    metricLabel: 'Mito desmentido',
  },
  {
    number: '04',
    title: 'Visión panorámica y ultravioleta',
    summary: 'Ven casi todo lo que ocurre a su alrededor sin girar la cabeza.',
    detail:
      'Sus ojos laterales les otorgan cerca de 340 grados de campo visual. Además, son tetracromáticos: perciben colores del espectro ultravioleta que los seres humanos no podemos imaginar.',
    metric: '340°',
    metricLabel: 'Campo visual',
  },
];
