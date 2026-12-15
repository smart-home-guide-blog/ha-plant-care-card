import type { Strings } from "./types.ts";

export const tr: Strings = {
  rtl: false,
  labels: {
    moisture: "Toprak nemi",
    temperature: "Sıcaklık",
    illuminance: "Işık",
    conductivity: "Besin (EC)",
    battery: "Pil",
  },
  status: { ok: "iyi", low: "düşük", high: "yüksek", noReading: "ölçüm yok", noData: "veri yok" },
  showHistory: "geçmişi göster",
  ideal: "ideal",
  atLeast: "en az",
  upTo: "en fazla",
  noSpeciesData: "tür verisi yok",
  pickSpecies: "Karşılaştırmak için kart düzenleyicide bir tür seçin.",
  noReadings: "Karşılaştırılacak ölçüm henüz yok.",
  allGood: "Her şey yolunda. Koşullar bu türe uygun.",
  partial: "{checked}/{total} kontrol edildi, her şey yolunda. Kalanların tür verisi veya ölçümü yok.",
  issues: { one: "1 şey ilgi bekliyor.", other: "{n} şey ilgi bekliyor." },
  sensorBattery: "Sensör pili",
  source: "Kaynak",
  noSpecies: "Tür seçilmedi",
  defaultName: "Bitki",
  loadingSpecies: "Tür verileri Open Plantbook'tan yükleniyor...",
  noIntegration: "Tür aralıklarını almak için Open Plantbook entegrasyonunu kurun.",
  lookupFailed: "Bu tür Open Plantbook'tan yüklenemedi.",
  noResults: "Open Plantbook'ta eşleşen tür yok.",
  lightAverage: "Gün ışığı ortalaması",
  lightNoStats:
    "Işık; günlük, haftalık ve aylık ortalamalara göre değerlendirilir. Bu sensörün henüz uzun vadeli istatistiği yok.",
  advice: {
    moisture: {
      low: { title: "Bitkiyi sulayın", detail: "Toprak, bu türün sevdiğinden daha kuru." },
      high: { title: "Toprağın kurumasını bekleyin", detail: "Sulamayı bırakın ve drenajı kontrol edin." },
    },
    temperature: {
      low: { title: "Daha sıcak bir yere alın", detail: "Cereyandan ve soğuk pencerelerden uzak tutun." },
      high: { title: "Sıcaktan uzaklaştırın", detail: "Kaloriferlerden ve öğle güneşinden kaçının." },
    },
    illuminance: {
      low: { title: "Daha fazla ışık verin", detail: "Pencereye yaklaştırın veya bitki lambası ekleyin." },
      high: { title: "Doğrudan güneşten koruyun", detail: "Pencereden uzaklaştırın veya perde kullanın." },
    },
    conductivity: {
      low: { title: "Hafifçe gübreleyin", detail: "Topraktaki besin seviyesi düşük." },
      high: { title: "Toprağı suyla yıkayın", detail: "Seviye düşene kadar gübrelemeye ara verin." },
    },
  },
  editor: {
    name: "Bitki adı",
    species: "Tür",
    image: "Fotoğraf (bir görsel seçin veya yükleyin)",
    moisture: "Toprak nemi sensörü",
    temperature: "Sıcaklık sensörü",
    illuminance: "Işık sensörü",
    conductivity: "Besin (iletkenlik) sensörü",
    battery: "Sensör pili",
    search: "Open Plantbook'ta ara",
  },
};
