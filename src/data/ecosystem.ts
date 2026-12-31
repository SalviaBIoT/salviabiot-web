import { HISTORICO_DIAS_ES, HISTORICO_TOTAL_ES, N_CAMPANAS } from "./horasHistoricas";
import type { MaturityLevel } from "../components/common/MaturityBadge";

export type StationId = "trb" | "yku" | "wyr" | "apu";

export interface StationModuleSpec {
  id: StationId;
  code: string;
  name: string;
  domain: string;
  maturity: MaturityLevel;
  maturityNote: string;
  svgPath: string;
  accentHex: string;
  accentBrightHex: string;
  summary: string;
  variables: string[];
  engineering: string[];
  application: string;
  biomeBadge: string;
}

export interface EcosystemPillar {
  id: "hardware" | "savia" | "mandarin";
  code: string;
  title: string;
  subtitle: string;
  summary: string;
  href: string;
  ctaLabel: string;
  accentHex: string;
  accentBrightHex: string;
}

export interface DataCycleStep {
  step: string;
  title: string;
  layer: string;
  description: string;
  tone: "earth" | "emerald" | "mandarin" | "ecosystem";
}

export const SITE_CONFIG = {
  version: "v3.0",
  domain: "salviabiot.com",
  platformName: "SalviaBIoT_Platform",
  /** Demostración pública con datos grabados de TRB-MYU-KTR-001; `app.` queda para la plataforma real. */
  demoUrl: "https://demo.salviabiot.com",
  platformTargetUrl:
    import.meta.env.VITE_PLATFORM_URL ?? "https://app.salviabiot.com",
  platformLive: import.meta.env.VITE_PLATFORM_LIVE === "true",
  founder: "Daniel Felipe Duque Lizarralde",
  founderRole: "Fundador · Ingeniería Electrónica (UTP)",
  location: "Pereira, Risaralda · Colombia",
  emails: {
    founder: "felipe@salviabiot.com",
    partnerships: "contacto@salviabiot.com",
    system: "savia@salviabiot.com",
  },
  whatsappNumber: (import.meta.env.VITE_WHATSAPP_NUMBER ?? "") as string,
  bookingUrl: (import.meta.env.VITE_BOOKING_URL ?? "") as string,
  githubOrg: "https://github.com/SalviaBIoT",
  socials: [
    {
      id: "linkedin" as const,
      label: "LinkedIn",
      handle: "company/salviabiot",
      url: "https://www.linkedin.com/company/salviabiot",
      brandHex: "#0A66C2",
      brandBrightHex: "#38BDF8",
    },
    {
      id: "instagram" as const,
      label: "Instagram",
      handle: "@salviabiot",
      url: "https://www.instagram.com/salviabiot/",
      brandHex: "#E4405F",
      brandBrightHex: "#F472B6",
    },
    {
      id: "facebook" as const,
      label: "Facebook",
      handle: "/salviabiot",
      url: "https://www.facebook.com/salviabiot/",
      brandHex: "#1877F2",
      brandBrightHex: "#60A5FA",
    },
    {
      id: "x" as const,
      label: "X",
      handle: "@SalviaBIoT",
      url: "https://x.com/SalviaBIoT",
      brandHex: "#94A3B8",
      brandBrightHex: "#F8FAFC",
    },
    {
      id: "youtube" as const,
      label: "YouTube",
      handle: "@SalviaBIoT",
      url: "https://www.youtube.com/@SalviaBIoT",
      brandHex: "#EF4444",
      brandBrightHex: "#F87171",
    },
    {
      id: "github" as const,
      label: "GitHub",
      handle: "@SalviaBIoT",
      url: "https://github.com/SalviaBIoT",
      brandHex: "#8B5CF6",
      brandBrightHex: "#C4B5FD",
    },
  ],
} as const;

export const HUD_METRICS = [
  {
    id: "campo",
    label: "PRUEBAS EN CAMPO",
    value: `${HISTORICO_DIAS_ES} días · ${N_CAMPANAS} pruebas`,
    unit: `${HISTORICO_TOTAL_ES} h de lecturas reales en Pereira`,
    accent: "text-[#34D399]",
  },
  {
    id: "base",
    label: "QUÉ FUNCIONA HOY",
    value: "1 estación probada",
    unit: "TerraBit operando · Yaku, Wayra y Apu en diseño",
    accent: "text-[#FACC15]",
  },
  {
    id: "local",
    label: "TUS DATOS SON TUYOS",
    value: "Autonomía de datos",
    unit: "Guarda en finca y descarga en CSV cuando quieras",
    accent: "text-[#38BDF8]",
  },
  {
    id: "territory",
    label: "TERRITORIO ACTIVO",
    value: "Pereira, Risaralda",
    unit: "Eje Cafetero · ~1.395 m s. n. m.",
    accent: "text-[#F8FAFC]",
  },
] as const;

export const ECOSYSTEM_PILLARS: EcosystemPillar[] = [
  {
    id: "hardware",
    code: "01 // PERCEPCIÓN EN CAMPO",
    title: "Estaciones Modulares",
    subtitle: "Una sola placa base (en diseño) para cuatro estaciones especializadas",
    summary:
      "Cuatro módulos ambientales intercambiables (TerraBit operando; Yaku, Wayra y Apu en hoja de ruta) sobre una misma base electrónica en diseño para campo y montaña.",
    href: "/estaciones",
    ctaLabel: "Explorar 4 estaciones",
    accentHex: "#AD703B",
    accentBrightHex: "var(--accent-earth)",
  },
  {
    id: "savia",
    code: "02 // SABIDURÍA DE LA TIERRA",
    title: "Savia",
    subtitle: "Memoria ambiental e inteligencia territorial",
    summary:
      "Guarda tus lecturas aunque no haya internet (en el equipo y en la finca), ordena el historial del predio y detecta anomalías a tiempo.",
    href: "/inteligencia",
    ctaLabel: "Ver arquitectura Savia",
    accentHex: "#10B981",
    accentBrightHex: "var(--accent-savia)",
  },
  {
    id: "mandarin",
    code: "03 // COPILOTO DE CAMPO",
    title: "Mandarín",
    subtitle: "Decisiones divididas en gajos accionables",
    summary:
      "Traduce la telemetría de Savia en alertas claras y recomendaciones prácticas por Web (WhatsApp y App móvil en hoja de ruta).",
    href: "/simulador",
    ctaLabel: "Probar Mandarín en vivo",
    accentHex: "#F97316",
    accentBrightHex: "var(--accent-mandarin)",
  },
];

export const STATIONS: StationModuleSpec[] = [
  {
    id: "trb",
    code: "TRB",
    name: "TerraBit",
    domain: "Tierra y Suelo",
    maturity: "validado",
    maturityNote: "Validado en campo (5 despliegues; CAMPO-005 dic 2026, en curso) a 5 V con Wi-Fi + MQTT",
    svgPath: "/brand/stations/TRB_TerraBit_Oscuro.svg",
    accentHex: "#AD703B",
    accentBrightHex: "var(--accent-earth)",
    summary:
      "Sensor que se entierra en tu finca para medir humedad del suelo a dos profundidades, temperatura de la raíz y qué tan seco está el aire para la planta.",
    variables: [
      "Humedad relativa de suelo a 2 profundidades (Sonda A y B)",
      "Temperatura radicular (DS18B20) + aire, HR, presión y VPD",
      "Conductividad eléctrica (EC) y perfil térmico profundo (en diseño)",
    ],
    engineering: [
      "Calibración física seco / agua (índice relativo 0–100 %)",
      "Filtro de media móvil exponencial (EMA) en RTC SRAM",
      "Registro íntegro en MicroSD + cola FIFO 30 lecturas (solar en diseño)",
    ],
    application: "Caficultura de altura, suelos orgánicos y monitoreo de turberas.",
    biomeBadge: "Suelo & Raíz",
  },
  {
    id: "yku",
    code: "YKU",
    name: "Yaku",
    domain: "Agua y Cuencas",
    maturity: "diseno",
    maturityNote: "En diseño; sin hardware ni series de campo publicadas",
    svgPath: "/brand/stations/YKU_Yaku_Oscuro.svg",
    accentHex: "#0284C7",
    accentBrightHex: "var(--accent-yaku)",
    summary:
      "Centinela hidrológico en diseño para vigilar nivel, temperatura y estabilidad fisicoquímica básica de fuentes de agua (indicador de apoyo; no sustituye laboratorio).",
    variables: [
      "Nivel de agua y temperatura hídrica (MVP Fase 1)",
      "Curva nivel-caudal por aforo en sitio (en diseño)",
      "pH, ORP y turbidez con calendario de calibración (Fase 2)",
    ],
    engineering: [
      "Sondas selladas IP68 de bajo consumo (en diseño)",
      "Compensación automática de temperatura",
      "Alertas tempranas por tasa de crecida (en diseño)",
    ],
    application: "Monitoreo de quebradas, bocatomas y reservorios altoandinos.",
    biomeBadge: "Cuencas Altoandinas",
  },
  {
    id: "wyr",
    code: "WYR",
    name: "Wayra",
    domain: "Aire y Atmósfera",
    maturity: "diseno",
    maturityNote: "En diseño; cálculo de VPD validado en simulador y TerraBit",
    svgPath: "/brand/stations/WYR_Wayra_Oscuro.svg",
    accentHex: "#94A3B8",
    accentBrightHex: "var(--accent-wayra)",
    summary:
      "Estación microclimática en diseño para caracterizar demanda evaporativa (VPD), lluvia y CO₂ ambiental como contexto del dosel (no equivale a créditos de carbono).",
    variables: [
      "Temperatura, humedad relativa, presión y cálculo de VPD",
      "Pluviómetro y radiación solar para evapotranspiración (en diseño)",
      "CO₂ ambiental NDIR y viento (extensiones en diseño)",
    ],
    engineering: [
      "Cálculo local de Déficit de Presión de Vapor (Tetens)",
      "Abrigo meteorológico ventilado anti-radiación (v4.6)",
      "Ventanas de riesgo fúngico con humedad foliar (hoja de ruta)",
    ],
    application: "Microclima en cultivos regenerativos y bosques de niebla.",
    biomeBadge: "Microclima & Aire",
  },
  {
    id: "apu",
    code: "APU",
    name: "Apu",
    domain: "Montaña y Páramo",
    maturity: "hoja_ruta",
    maturityNote: "En diseño / Hoja de ruta; sin pruebas de alcance LoRa publicadas",
    svgPath: "/brand/stations/APU_Apu_Oscuro.svg",
    accentHex: "#10B981",
    accentBrightHex: "var(--accent-savia)",
    summary:
      "Concentrador territorial en diseño para articular nodos satélite en zonas sin cobertura celular y respaldar lecturas en campo.",
    variables: [
      "Enlace radio sub-GHz LoRa / ESP-NOW (en diseño)",
      "Almacenamiento local y compresión de paquetes (en diseño)",
      "Telemetría de salud y batería de la red",
    ],
    engineering: [
      "Enlace ascendente LTE-M / Satelital hacia Savia (hoja de ruta)",
      "Buffer persistente en MicroSD + memoria flash",
      "Protocolo Savia Link en desarrollo (hoy Wi-Fi + MQTT)",
    ],
    application: "Despliegues de alta montaña, reservas naturales y corredores de páramo.",
    biomeBadge: "Concentrador LoRa",
  },
];

export const AI_AGENTS = {
  savia: {
    name: "Savia",
    role: "Sabiduría de la Tierra",
    maturity: "banco" as MaturityLevel,
    maturityNote:
      "Plataforma funcional en taller, sin depender de la nube; nube pública en desarrollo",
    tagline:
      "Motor analítico que funciona sin depender de la nube y convierte mediciones continuas en memoria histórica, detección de anomalías y respaldo ambiental del territorio.",
    specs: [
      {
        label: "Ingesta y Respaldo",
        value:
          "Hoy recibe datos por Wi-Fi (a través de un servicio intermedio) y desde el archivo de la tarjeta MicroSD; el canal propio de SalviaBIoT está en desarrollo.",
      },
      {
        label: "Memoria Ambiental",
        value:
          "Organiza series históricas de suelo, aire y microclima en una base de datos local para entender la evolución de cada predio.",
      },
      {
        label: "Alertas y Seguridad",
        value:
          "Detecta anomalías hídricas y térmicas con candados de seguridad, sin depender de la nube.",
      },
      {
        label: "Respaldo Territorial",
        value:
          "Genera historiales trazables y exportables (.xlsx / CSV) para apoyar conservación e investigación (no certifica créditos de carbono).",
      },
    ],
  },
  mandarin: {
    name: "Mandarín",
    role: "Copiloto de Campo",
    maturity: "banco" as MaturityLevel,
    maturityNote:
      "Simulador determinista operativo en web; copiloto de IA en la plataforma, que funciona sin depender de la nube",
    tagline:
      "Intérprete cercano que traduce la complejidad analítica de Savia en gajos claros, alertas prácticas y decisiones accionables para el campo.",
    specs: [
      {
        label: "Arquitectura en Gajos",
        value:
          "Separa cada lectura en gajos independientes: balance hídrico del suelo, microclima, energía solar y recomendación práctica.",
      },
      {
        label: "Recomendación de Riego",
        value:
          "Calcula ventanas y láminas de riego según humedad edáfica, VPD y pronóstico (actuación automática sobre válvulas en hoja de ruta).",
      },
      {
        label: "Contexto Territorial",
        value:
          "Traduce VPD, estrés hídrico y umbrales técnicos a lenguaje cotidiano para productores, fincas y guardabosques.",
      },
      {
        label: "Canales de Entrega",
        value:
          "Operativo hoy en Simulador Web y en la plataforma; alertas automáticas por WhatsApp y App móvil en hoja de ruta.",
      },
    ],
  },
} as const;

export const DATA_CYCLE_STEPS: DataCycleStep[] = [
  {
    step: "01",
    title: "Percepción en Tierra",
    layer: "TRB · YKU · WYR · APU",
    description:
      "Las estaciones leen variables de suelo, agua o aire, suavizan cada lectura y la respaldan en MicroSD antes de enviarla por Wi-Fi.",
    tone: "earth",
  },
  {
    step: "02",
    title: "Memoria en Savia",
    layer: "Savia · Sabiduría de la Tierra",
    description:
      "Savia organiza el historial ambiental del predio en la plataforma, sin depender de la nube, para detectar anomalías hídricas o climáticas a tiempo.",
    tone: "emerald",
  },
  {
    step: "03",
    title: "Gajos en Mandarín",
    layer: "Mandarín · Copiloto",
    description:
      "Los datos complejos se dividen en gajos comprensibles: estado hídrico, alerta de microclima, recomendación de riego y salud del nodo.",
    tone: "mandarin",
  },
  {
    step: "04",
    title: "Sanación del Territorio",
    layer: "Acción Regenerativa",
    description:
      "Productores, investigadores y comunidades intervienen con precisión en el momento justo, cerrando el ciclo de reciprocidad tecnológica.",
    tone: "ecosystem",
  },
];

export const ETYMOLOGY_ROOTS = [
  {
    word: "Salvare",
    origin: "Latín",
    meaning:
      "Sanar, conservar y sostener el propósito ético de cuidado sobre cada cuenca y suelo.",
    tone: "emerald" as const,
  },
  {
    word: "Silva",
    origin: "Latín · Linaje",
    meaning:
      "Bosque vivo y homenaje a nuestro origen familiar ligado al respeto por la tierra.",
    tone: "earth" as const,
  },
  {
    word: "Sage",
    origin: "Inglés",
    meaning:
      "Sabiduría viva: el puente técnico que traduce la memoria del ecosistema en decisiones.",
    tone: "solar" as const,
  },
];

export const FIELD_EVIDENCE = {
  reportCode: "CAMPO-004",
  nodeLabel: "TRB-MYU-KTR-001",
  windowDates: "11–15 nov 2026 · Alimentación 5 V",
  territory: "Pereira · Eje Cafetero, Colombia (~1.395 m s. n. m.)",
  summary:
    "Corrida continua de 97,14 h en campo (11–15 nov 2026) con ciclo real de ~306,18 s (300 s Deep Sleep + 6,18 s activo), 0 errores de bus I2C/1-Wire, duty cycle de 2,02 % y ciclo semidiurno compatible con la marea barométrica S₂ (~1.395 m s. n. m.).",
  metrics: [
    {
      id: "samples",
      label: "MUESTRAS EN CAMPO",
      value: "1.144",
      detail: "97,14 h continuas · ~99,6 % de ciclos esperados",
      accent: "text-[#34D399]",
    },
    {
      id: "duty",
      label: "DUTY CYCLE ACTIVO",
      value: "2,02 %",
      detail: "6,18 s activo / 300 s en reposo profundo (5 V)",
      accent: "text-[#FACC15]",
    },
    {
      id: "bus",
      label: "ERRORES I2C / 1-WIRE",
      value: "0,00 %",
      detail: "Cero fallos de bus en toda la sesión",
      accent: "text-[#38BDF8]",
    },
    {
      id: "next-milestone",
      label: "META EN CURSO",
      value: "1.000 h",
      detail: "CAMPO-006 con sensor de referencia y perfil energético",
      accent: "text-[#FB923C]",
    },
  ],
} as const;

export type EnergyProfileId = "INT" | "MYU";
export type MessengerProfileId = "CHK" | "KTR";

export interface ArchitectureProfileSpec<T extends string> {
  id: T;
  name: string;
  subtitle: string;
  maturity: MaturityLevel;
  maturityNote: string;
  summary: string;
  useCase: string;
  accentHex: string;
  accentBrightHex: string;
  badgeNote: string;
}

export const ENERGY_PROFILES: ArchitectureProfileSpec<EnergyProfileId>[] = [
  {
    id: "INT",
    name: "INTI · Solar Autónomo",
    subtitle: "Energía fotovoltaica + Deep Sleep",
    maturity: "diseno",
    maturityNote: "En diseño; CAMPO-001..004 operaron con alimentación continua de 5 V",
    summary:
      "Perfil objetivo con panel solar, gestión MPPT y batería recargable para operar semanas sin red eléctrica. Hoy el nodo validado opera a 5 V mientras se mide el presupuesto energético.",
    useCase: "Lotes remotos, páramos, quebradas y estaciones autónomas.",
    accentHex: "#FACC15",
    accentBrightHex: "var(--accent-inti)",
    badgeNote: "Perfil en diseño · Insignia INTI",
  },
  {
    id: "MYU",
    name: "MAYU · Alimentación Continua",
    subtitle: "Energía fija AC/DC regulada (5 V)",
    maturity: "validado",
    maturityNote: "Operación a 5 V validada en CAMPO-004 (97,14 h)",
    summary:
      "Suministro eléctrico continuo de 5 V para nodos maestros, invernaderos, beneficios o puntos con acceso a red.",
    useCase: "Gateways APU, beneficios de café, semilleros y estaciones base.",
    accentHex: "#38BDF8",
    accentBrightHex: "var(--accent-yaku)",
    badgeNote: "Operación 5 V validada",
  },
];

export const MESSENGER_PROFILES: ArchitectureProfileSpec<MessengerProfileId>[] = [
  {
    id: "CHK",
    name: "CHASKI · Radio Local",
    subtitle: "LoRa sub-GHz / ESP-NOW · Savia Link binario",
    maturity: "hoja_ruta",
    maturityNote: "Hoja de ruta; el firmware actual usa Wi-Fi + MQTT",
    summary:
      "Enlace de bajo consumo proyectado entre nodos satélite y el concentrador APU sin depender de cobertura celular en parcela.",
    useCase: "Redes multi-nodo en bosques de niebla, cafetales y cuencas.",
    accentHex: "#AD703B",
    accentBrightHex: "var(--accent-earth)",
    badgeNote: "En hoja de ruta · Insignia CHASKI",
  },
  {
    id: "KTR",
    name: "KUNTUR · Enlace Ascendente",
    subtitle: "Wi-Fi + MQTT validado · LTE-M / Satelital en ruta",
    maturity: "validado",
    maturityNote:
      "Wi-Fi + MQTT (puente Ubidots) + MicroSD + FIFO 30 lecturas validados; LTE-M, satélite y broker salviabiot/v1 en desarrollo",
    summary:
      "Transmisión por Wi-Fi/MQTT (actualmente vía puente Ubidots mientras madura el broker propio salviabiot/v1), con respaldo íntegro en MicroSD y cola FIFO de 30 lecturas en RTC SRAM.",
    useCase: "Nodos directos con Wi-Fi o concentradores APU hacia la nube.",
    accentHex: "#10B981",
    accentBrightHex: "var(--accent-savia)",
    badgeNote: "Wi-Fi/MQTT validado · LTE-M en ruta",
  },
];

export type GalleryCategory = "campo" | "hardware" | "presentaciones";

export interface FieldGalleryItem {
  id: string;
  category: GalleryCategory;
  categoryLabel: string;
  title: string;
  location: string;
  stage: string;
  description: string;
  accentHex: string;
  imageUrl?: string;
}

export const FIELD_GALLERY_ITEMS: FieldGalleryItem[] = [
  {
    id: "campo-005-sistema",
    category: "campo",
    categoryLabel: "Despliegues en Campo",
    title: "Estación TRB-MYU-KTR-001 en Sustrato Real (CAMPO-005)",
    location: "Pereira · Risaralda (~1.395 m s. n. m.)",
    stage: "En operación · >488 h continuas",
    imageUrl: "/media/salviabiot/campo-005-sistema.webp",
    description:
      "Vista completa de la estación operando en planta real con sondas de suelo, electrónica modular protegida y registro continuo sin fallas.",
    accentHex: "#10B981",
  },
  {
    id: "campo-005-conexion",
    category: "campo",
    categoryLabel: "Despliegues en Campo",
    title: "Conexión Sonda en Tierra – Electrónica de Borde",
    location: "Pereira · Eje Cafetero",
    stage: "Lectura continua · 0 reinicios",
    imageUrl: "/media/salviabiot/campo-005-conexion.webp",
    description:
      "Integración directa entre la sonda capacitiva de humedad en sustrato y el nodo ESP32 con respaldo local en tarjeta MicroSD.",
    accentHex: "#38BDF8",
  },
  {
    id: "campo-005-circuito",
    category: "hardware",
    categoryLabel: "Hardware & Banco",
    title: "Arquitectura Interna: ESP32, MicroSD, RTC, BME280 y OLED",
    location: "Banco y Campo · Pereira",
    stage: "Firmware 5.1.0-rc.1",
    imageUrl: "/media/salviabiot/campo-005-circuito.webp",
    description:
      "Los módulos, dentro de una caja con ranuras de ventilación y tapa transparente: microcontrolador ESP32, reloj en tiempo real (RTC), almacenamiento MicroSD, sensor ambiental y pantalla OLED.",
    accentHex: "#AD703B",
  },
  {
    id: "campo-005-sonda-ip",
    category: "hardware",
    categoryLabel: "Hardware & Banco",
    title: "Sonda Capacitiva en Sustrato y Caja Cerrada Exterior",
    location: "Pereira · Prueba prolongada",
    stage: "Protección en intemperie",
    imageUrl: "/media/salviabiot/campo-005-sonda-ip.webp",
    description:
      "Detalle de la sonda instalada en zona radicular junto a la caja de la electrónica, con la tapa cerrada, durante la prueba en el patio.",
    accentHex: "#F97316",
  },
];
