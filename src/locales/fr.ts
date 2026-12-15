import type { Strings } from "./types.ts";

export const fr: Strings = {
  rtl: false,
  labels: {
    moisture: "Humidité du sol",
    temperature: "Température",
    illuminance: "Lumière",
    conductivity: "Nutriments (EC)",
    battery: "Batterie",
  },
  status: { ok: "ok", low: "trop bas", high: "trop haut", noReading: "pas de mesure", noData: "pas de données" },
  showHistory: "afficher l'historique",
  ideal: "idéal",
  atLeast: "au moins",
  upTo: "jusqu'à",
  noSpeciesData: "pas de données sur l'espèce",
  pickSpecies: "Choisissez une espèce dans l'éditeur de la carte pour comparer.",
  noReadings: "Aucune mesure à comparer pour l'instant.",
  allGood: "Tout va bien. Les conditions conviennent à cette espèce.",
  partial: "{checked} sur {total} vérifiés, tout va bien. Les autres n'ont pas de données d'espèce ou de mesure.",
  issues: { one: "1 point demande de l'attention.", other: "{n} points demandent de l'attention." },
  sensorBattery: "Batterie du capteur",
  source: "Source",
  noSpecies: "Aucune espèce sélectionnée",
  defaultName: "Plante",
  loadingSpecies: "Chargement des données de l'espèce depuis Open Plantbook...",
  noIntegration: "Installez l'intégration Open Plantbook pour obtenir les plages de l'espèce.",
  lookupFailed: "Impossible de charger cette espèce depuis Open Plantbook.",
  noResults: "Aucune espèce correspondante dans Open Plantbook.",
  lightAverage: "Moyenne de lumière du jour",
  lightNoStats:
    "La lumière est jugée sur des moyennes quotidiennes, hebdomadaires et mensuelles. Ce capteur n'a pas encore de statistiques à long terme.",
  advice: {
    moisture: {
      low: { title: "Arrosez la plante", detail: "Le sol est plus sec que ce que cette espèce apprécie." },
      high: { title: "Laissez le sol sécher", detail: "Arrêtez d'arroser et vérifiez le drainage." },
    },
    temperature: {
      low: {
        title: "Placez-la dans un endroit plus chaud",
        detail: "Éloignez-la des courants d'air et des fenêtres froides.",
      },
      high: { title: "Éloignez-la de la chaleur", detail: "Évitez les radiateurs et le plein soleil de midi." },
    },
    illuminance: {
      low: {
        title: "Donnez-lui plus de lumière",
        detail: "Rapprochez-la d'une fenêtre ou ajoutez une lampe de culture.",
      },
      high: { title: "Protégez-la du soleil direct", detail: "Éloignez-la de la fenêtre ou utilisez un rideau." },
    },
    conductivity: {
      low: { title: "Fertilisez légèrement", detail: "Le niveau de nutriments dans le sol est bas." },
      high: { title: "Rincez le sol à l'eau", detail: "Suspendez l'engrais jusqu'à ce que le niveau baisse." },
    },
  },
  editor: {
    name: "Nom de la plante",
    species: "Espèce",
    image: "Photo (choisissez ou importez une image)",
    moisture: "Capteur d'humidité du sol",
    temperature: "Capteur de température",
    illuminance: "Capteur de lumière",
    conductivity: "Capteur de nutriments (conductivité)",
    battery: "Batterie du capteur",
    search: "Rechercher dans Open Plantbook",
  },
};
