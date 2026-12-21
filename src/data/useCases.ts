/**
 * Casos de uso públicos. Regla: solo se afirma lo respaldado por las campañas
 * CAMPO-001..004 (TerraBit midiendo suelo, raíz y aire). Todo lo demás se
 * etiqueta como piloto por validar u hoja de ruta.
 *
 * `photo`: ruta en /public (p. ej. "/media/casos/cafe.jpg"). Si es `undefined`
 * la tarjeta no muestra imagen ni marcador vacío.
 */
export interface UseCase {
  id: string;
  /** Estado honesto de la solución para ESTE caso (no es la escala de hardware). */
  badge: { es: string; en: string };
  tone: "ok" | "wip" | "plan";
  photo?: string;
  photoAlt?: { es: string; en: string };
  title: { es: string; en: string };
  problem: { es: string; en: string };
  measures: { es: string; en: string };
  decision: { es: string; en: string };
  status: { es: string; en: string };
}

export const USE_CASES: UseCase[] = [
  {
    id: "cafe-altura",
    badge: { es: "Sensor probado · piloto por validar", en: "Sensor tested · pilot to validate" },
    tone: "wip",
    title: { es: "Café y cultivos de altura", en: "Coffee and highland crops" },
    problem: {
      es: "Decidir cuándo regar o cuándo el suelo ya perdió reserva se hace a ojo, y el daño se ve cuando la planta ya sufre.",
      en: "Deciding when to irrigate, or when the soil has lost its reserve, is done by eye; damage shows once the plant already suffers.",
    },
    measures: {
      es: "TerraBit mide la humedad del suelo a dos profundidades, la temperatura de la raíz y el aire (temperatura, humedad, presión).",
      en: "TerraBit measures soil moisture at two depths, root temperature and the air (temperature, humidity, pressure).",
    },
    decision: {
      es: "Mandarín traduce esas lecturas en un aviso simple: cuándo regar, si el aire está muy seco para la planta y cómo va el equipo.",
      en: "Mandarín turns those readings into a plain alert: when to irrigate, whether the air is too dry for the plant and how the node is doing.",
    },
    status: {
      es: "El sensor ya midió en campo en Pereira (5 pruebas). Con fincas cafeteras se validará en el programa Finca Zero.",
      en: "The sensor has already measured in the field in Pereira (5 tests). It will be validated with coffee farms in the Finca Zero program.",
    },
  },
  {
    id: "huerta",
    badge: { es: "Hoja de ruta", en: "Roadmap" },
    tone: "plan",
    title: { es: "Huerta y hortalizas", en: "Vegetable gardens" },
    problem: {
      es: "En camas pequeñas el riego por costumbre gasta agua de más o se queda corto en días calurosos.",
      en: "In small beds, routine watering either wastes water or falls short on hot days.",
    },
    measures: {
      es: "Las mismas lecturas de suelo y aire de TerraBit, en un punto con corriente de 5 V y Wi-Fi o con registro en tarjeta SD.",
      en: "The same TerraBit soil and air readings, at a point with 5 V power and Wi-Fi or logging to an SD card.",
    },
    decision: {
      es: "El simulador Mandarín ya muestra cómo cambia la recomendación de riego según humedad, temperatura y pronóstico de lluvia.",
      en: "The Mandarín simulator already shows how the irrigation advice changes with moisture, temperature and rain forecast.",
    },
    status: {
      es: "Hoja de ruta: aún no hay un piloto de huerta; hoy se puede probar la lógica en el simulador.",
      en: "Roadmap: there is no garden pilot yet; today the logic can be tried in the simulator.",
    },
  },
  {
    id: "reserva-paramo",
    badge: { es: "Hoja de ruta", en: "Roadmap" },
    tone: "plan",
    title: { es: "Reservas, cuencas y páramo", en: "Reserves, watersheds and páramo" },
    problem: {
      es: "Vigilar quebradas, bocatomas y zonas altas sin señal de celular es costoso y casi siempre se hace de forma esporádica.",
      en: "Monitoring streams, intakes and high-altitude areas without cell coverage is costly and usually sporadic.",
    },
    measures: {
      es: "Yaku (agua) y Apu (enlace entre estaciones en zonas sin señal) están en diseño; TerraBit puede aportar el contexto de suelo y aire.",
      en: "Yaku (water) and Apu (link between stations in areas without coverage) are in design; TerraBit can provide soil and air context.",
    },
    decision: {
      es: "Series históricas descargables para planes de manejo y reportes de conservación.",
      en: "Downloadable historical series for management plans and conservation reports.",
    },
    status: {
      es: "Hoja de ruta. El suelo y el aire se podrían pilotear con TerraBit; agua y enlace sin señal llegan después de CAMPO-006.",
      en: "Roadmap. Soil and air could be piloted with TerraBit; water and the no-coverage link come after CAMPO-006.",
    },
  },
  {
    id: "investigacion",
    badge: { es: "Disponible hoy", en: "Available today" },
    tone: "ok",
    title: { es: "Investigación y semilleros", en: "Research and student groups" },
    problem: {
      es: "Los equipos necesitan datos reales, con sus fallos, para contrastar modelos y calibrar sensores.",
      en: "Research teams need real data, failures included, to test models and calibrate sensors.",
    },
    measures: {
      es: "Cuatro campañas con CSV públicos (licencia CC BY 4.0) y hallazgos de fallos documentados.",
      en: "Four campaigns with public CSV files (CC BY 4.0 license) and documented failure findings.",
    },
    decision: {
      es: "Descargar los datos, reproducirlos en el simulador y proponer una alianza o campaña conjunta.",
      en: "Download the data, replay it in the simulator and propose a joint partnership or campaign.",
    },
    status: {
      es: "Disponible hoy: datos abiertos de CAMPO-001 a CAMPO-005.",
      en: "Available today: open data from CAMPO-001 to CAMPO-005.",
    },
  },
];
