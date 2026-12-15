import type { Strings } from "./types.ts";

export const pl: Strings = {
  rtl: false,
  labels: {
    moisture: "Wilgotność gleby",
    temperature: "Temperatura",
    illuminance: "Światło",
    conductivity: "Składniki odżywcze (EC)",
    battery: "Bateria",
  },
  status: { ok: "ok", low: "za nisko", high: "za wysoko", noReading: "brak odczytu", noData: "brak danych" },
  showHistory: "pokaż historię",
  ideal: "idealnie",
  atLeast: "co najmniej",
  upTo: "do",
  noSpeciesData: "brak danych o gatunku",
  pickSpecies: "Wybierz gatunek w edytorze karty, żeby porównać.",
  noReadings: "Brak odczytów do porównania.",
  allGood: "Wszystko w porządku. Warunki pasują do tego gatunku.",
  partial: "{checked} z {total} sprawdzono, wszystko w porządku. Reszta nie ma danych gatunku albo odczytu.",
  issues: { one: "1 rzecz wymaga uwagi.", few: "{n} rzeczy wymagają uwagi.", other: "{n} rzeczy wymaga uwagi." },
  sensorBattery: "Bateria czujnika",
  source: "Źródło",
  noSpecies: "Nie wybrano gatunku",
  defaultName: "Roślina",
  loadingSpecies: "Wczytuję dane gatunku z Open Plantbook...",
  noIntegration: "Zainstaluj integrację Open Plantbook, aby uzyskać zakresy dla gatunku.",
  lookupFailed: "Nie udało się wczytać tego gatunku z Open Plantbook.",
  noResults: "Nie znaleziono pasującego gatunku w Open Plantbook.",
  lightAverage: "Średnia światła dziennego",
  lightNoStats:
    "Światło oceniamy według średniej dobowej, tygodniowej i miesięcznej. Ten czujnik nie ma jeszcze statystyk długoterminowych.",
  advice: {
    moisture: {
      low: { title: "Podlej roślinę", detail: "Gleba jest suchsza, niż lubi ten gatunek." },
      high: { title: "Pozwól glebie przeschnąć", detail: "Wstrzymaj podlewanie i sprawdź drenaż." },
    },
    temperature: {
      low: { title: "Przenieś w cieplejsze miejsce", detail: "Trzymaj z dala od przeciągów i zimnych okien." },
      high: { title: "Przenieś z dala od ciepła", detail: "Unikaj kaloryferów i ostrego południowego słońca." },
    },
    illuminance: {
      low: { title: "Daj więcej światła", detail: "Przesuń bliżej okna albo dodaj lampę do roślin." },
      high: { title: "Osłoń przed ostrym słońcem", detail: "Odsuń od okna albo użyj zasłony." },
    },
    conductivity: {
      low: { title: "Lekko nawieź", detail: "Poziom składników odżywczych w glebie jest niski." },
      high: { title: "Przepłucz glebę wodą", detail: "Wstrzymaj nawożenie, aż poziom spadnie." },
    },
  },
  editor: {
    name: "Nazwa rośliny",
    species: "Gatunek",
    image: "Zdjęcie (wybierz lub wgraj obraz)",
    moisture: "Czujnik wilgotności gleby",
    temperature: "Czujnik temperatury",
    illuminance: "Czujnik światła",
    conductivity: "Czujnik składników odżywczych (przewodność)",
    battery: "Bateria czujnika",
    search: "Szukaj w Open Plantbook",
  },
};
