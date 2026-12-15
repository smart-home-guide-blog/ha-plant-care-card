import type { Strings } from "./types.ts";

export const it: Strings = {
  rtl: false,
  labels: {
    moisture: "Umidità del terreno",
    temperature: "Temperatura",
    illuminance: "Luce",
    conductivity: "Nutrienti (EC)",
    battery: "Batteria",
  },
  status: { ok: "ok", low: "basso", high: "alto", noReading: "nessuna lettura", noData: "nessun dato" },
  showHistory: "mostra cronologia",
  ideal: "ideale",
  atLeast: "almeno",
  upTo: "fino a",
  noSpeciesData: "nessun dato sulla specie",
  pickSpecies: "Scegli una specie nell'editor della scheda per confrontare.",
  noReadings: "Ancora nessuna lettura da confrontare.",
  allGood: "Tutto bene. Le condizioni vanno bene per questa specie.",
  partial: "{checked} di {total} controllati, tutto bene. Gli altri non hanno dati sulla specie o lettura.",
  issues: { one: "1 cosa richiede attenzione.", other: "{n} cose richiedono attenzione." },
  sensorBattery: "Batteria del sensore",
  source: "Fonte",
  noSpecies: "Nessuna specie selezionata",
  defaultName: "Pianta",
  loadingSpecies: "Caricamento dei dati della specie da Open Plantbook...",
  noIntegration: "Installa l'integrazione Open Plantbook per ottenere gli intervalli della specie.",
  lookupFailed: "Impossibile caricare questa specie da Open Plantbook.",
  noResults: "Nessuna specie corrispondente in Open Plantbook.",
  lightAverage: "Media della luce diurna",
  lightNoStats:
    "La luce viene valutata sulle medie giornaliere, settimanali e mensili. Questo sensore non ha ancora statistiche a lungo termine.",
  advice: {
    moisture: {
      low: { title: "Innaffia la pianta", detail: "Il terreno è più asciutto di quanto piaccia a questa specie." },
      high: { title: "Lascia asciugare il terreno", detail: "Sospendi l'irrigazione e controlla il drenaggio." },
    },
    temperature: {
      low: { title: "Spostala in un posto più caldo", detail: "Tienila lontana da correnti d'aria e finestre fredde." },
      high: { title: "Allontanala dal calore", detail: "Evita termosifoni e sole diretto di mezzogiorno." },
    },
    illuminance: {
      low: { title: "Dalle più luce", detail: "Avvicinala a una finestra o aggiungi una lampada per piante." },
      high: { title: "Proteggila dal sole diretto", detail: "Allontanala dalla finestra o usa una tenda." },
    },
    conductivity: {
      low: { title: "Concima leggermente", detail: "Il livello di nutrienti nel terreno è basso." },
      high: { title: "Lava il terreno con acqua", detail: "Sospendi la concimazione finché il livello non scende." },
    },
  },
  editor: {
    name: "Nome della pianta",
    species: "Specie",
    image: "Foto (scegli o carica un'immagine)",
    moisture: "Sensore di umidità del terreno",
    temperature: "Sensore di temperatura",
    illuminance: "Sensore di luce",
    conductivity: "Sensore di nutrienti (conducibilità)",
    battery: "Batteria del sensore",
    search: "Cerca in Open Plantbook",
  },
};
