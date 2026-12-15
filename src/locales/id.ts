import type { Strings } from "./types.ts";

export const id: Strings = {
  rtl: false,
  labels: {
    moisture: "Kelembapan tanah",
    temperature: "Suhu",
    illuminance: "Cahaya",
    conductivity: "Nutrisi (EC)",
    battery: "Baterai",
  },
  status: { ok: "baik", low: "rendah", high: "tinggi", noReading: "tidak ada pembacaan", noData: "belum ada data" },
  showHistory: "tampilkan riwayat",
  ideal: "ideal",
  atLeast: "minimal",
  upTo: "hingga",
  noSpeciesData: "tidak ada data spesies",
  pickSpecies: "Pilih spesies di editor kartu untuk membandingkan.",
  noReadings: "Belum ada pembacaan untuk dibandingkan.",
  allGood: "Semua baik. Kondisinya cocok untuk spesies ini.",
  partial: "{checked} dari {total} diperiksa, semuanya baik. Sisanya tidak punya data spesies atau pembacaan.",
  issues: { other: "{n} hal perlu diperhatikan." },
  sensorBattery: "Baterai sensor",
  source: "Sumber",
  noSpecies: "Belum ada spesies dipilih",
  defaultName: "Tanaman",
  loadingSpecies: "Memuat data spesies dari Open Plantbook...",
  noIntegration: "Pasang integrasi Open Plantbook untuk mendapatkan rentang spesies.",
  lookupFailed: "Spesies ini tidak dapat dimuat dari Open Plantbook.",
  noResults: "Tidak ada spesies yang cocok di Open Plantbook.",
  lightAverage: "Rata-rata cahaya siang",
  lightNoStats:
    "Cahaya dinilai dari rata-rata harian, mingguan, dan bulanan. Sensor ini belum memiliki statistik jangka panjang.",
  advice: {
    moisture: {
      low: { title: "Siram tanamannya", detail: "Tanah lebih kering daripada yang disukai spesies ini." },
      high: { title: "Biarkan tanah mengering", detail: "Tahan penyiraman dan periksa drainase." },
    },
    temperature: {
      low: { title: "Pindahkan ke tempat lebih hangat", detail: "Jauhkan dari angin dan jendela yang dingin." },
      high: { title: "Jauhkan dari panas", detail: "Hindari radiator dan sinar matahari langsung siang hari." },
    },
    illuminance: {
      low: { title: "Beri lebih banyak cahaya", detail: "Dekatkan ke jendela atau tambahkan lampu tanaman." },
      high: { title: "Lindungi dari matahari langsung", detail: "Jauhkan dari jendela atau pakai tirai." },
    },
    conductivity: {
      low: { title: "Beri pupuk secukupnya", detail: "Kadar nutrisi di tanah rendah." },
      high: { title: "Bilas tanah dengan air", detail: "Hentikan pemupukan sampai kadarnya turun." },
    },
  },
  editor: {
    name: "Nama tanaman",
    species: "Spesies",
    image: "Foto (pilih atau unggah gambar)",
    moisture: "Sensor kelembapan tanah",
    temperature: "Sensor suhu",
    illuminance: "Sensor cahaya",
    conductivity: "Sensor nutrisi (konduktivitas)",
    battery: "Baterai sensor",
    search: "Cari di Open Plantbook",
  },
};
