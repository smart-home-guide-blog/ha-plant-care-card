import type { Strings } from "./types.ts";

export const es: Strings = {
  rtl: false,
  labels: {
    moisture: "Humedad del suelo",
    temperature: "Temperatura",
    illuminance: "Luz",
    conductivity: "Nutrientes (EC)",
    battery: "Batería",
  },
  status: { ok: "ok", low: "bajo", high: "alto", noReading: "sin lectura", noData: "sin datos" },
  showHistory: "ver historial",
  ideal: "ideal",
  atLeast: "al menos",
  upTo: "hasta",
  noSpeciesData: "sin datos de la especie",
  pickSpecies: "Elige una especie en el editor de la tarjeta para comparar.",
  noReadings: "Aún no hay lecturas para comparar.",
  allGood: "Todo bien. Las condiciones son adecuadas para esta especie.",
  partial: "{checked} de {total} comprobados, todo bien. El resto no tiene datos de la especie o lectura.",
  issues: { one: "1 cosa necesita atención.", other: "{n} cosas necesitan atención." },
  sensorBattery: "Batería del sensor",
  source: "Fuente",
  noSpecies: "Ninguna especie seleccionada",
  defaultName: "Planta",
  loadingSpecies: "Cargando datos de la especie desde Open Plantbook...",
  noIntegration: "Instala la integración Open Plantbook para obtener los rangos de la especie.",
  lookupFailed: "No se pudo cargar esta especie desde Open Plantbook.",
  noResults: "No hay ninguna especie que coincida en Open Plantbook.",
  lightAverage: "Promedio de luz diurna",
  lightNoStats:
    "La luz se juzga por promedios diarios, semanales y mensuales. Este sensor aún no tiene estadísticas a largo plazo.",
  advice: {
    moisture: {
      low: { title: "Riega la planta", detail: "El suelo está más seco de lo que le gusta a esta especie." },
      high: { title: "Deja que el suelo se seque", detail: "Espera para regar y revisa el drenaje." },
    },
    temperature: {
      low: {
        title: "Ponla en un lugar más cálido",
        detail: "Aléjala de las corrientes de aire y de las ventanas frías.",
      },
      high: { title: "Aléjala del calor", detail: "Evita los radiadores y el sol directo del mediodía." },
    },
    illuminance: {
      low: { title: "Dale más luz", detail: "Acércala a una ventana o añade una lámpara de cultivo." },
      high: { title: "Protégela del sol directo", detail: "Aléjala de la ventana o usa una cortina." },
    },
    conductivity: {
      low: { title: "Abona ligeramente", detail: "El nivel de nutrientes del suelo es bajo." },
      high: { title: "Lava el suelo con agua", detail: "Pausa el abono hasta que baje el nivel." },
    },
  },
  editor: {
    name: "Nombre de la planta",
    species: "Especie",
    image: "Foto (elige o sube una imagen)",
    moisture: "Sensor de humedad del suelo",
    temperature: "Sensor de temperatura",
    illuminance: "Sensor de luz",
    conductivity: "Sensor de nutrientes (conductividad)",
    battery: "Batería del sensor",
    search: "Buscar en Open Plantbook",
  },
};
