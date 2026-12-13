import type { Strings } from "./types.ts";

export const hi: Strings = {
  rtl: false,
  labels: {
    moisture: "मिट्टी की नमी",
    temperature: "तापमान",
    illuminance: "रोशनी",
    conductivity: "पोषक तत्व (EC)",
    battery: "बैटरी",
  },
  status: { ok: "ठीक", low: "कम", high: "ज़्यादा", noReading: "रीडिंग नहीं", noData: "डेटा नहीं" },
  showHistory: "इतिहास देखें",
  ideal: "आदर्श",
  atLeast: "कम से कम",
  upTo: "अधिकतम",
  noSpeciesData: "प्रजाति का डेटा नहीं",
  pickSpecies: "तुलना के लिए कार्ड एडिटर में कोई प्रजाति चुनें।",
  noReadings: "तुलना के लिए अभी कोई रीडिंग नहीं है।",
  allGood: "सब ठीक है। हालात इस प्रजाति के अनुकूल हैं।",
  partial: "{total} में से {checked} जाँचे गए, सब ठीक है। बाकी में प्रजाति का डेटा या रीडिंग नहीं है।",
  issues: { one: "1 बात पर ध्यान देने की ज़रूरत है।", other: "{n} बातों पर ध्यान देने की ज़रूरत है।" },
  sensorBattery: "सेंसर की बैटरी",
  source: "स्रोत",
  exampleValues: "प्रजाति की सीमाएँ उदाहरण मान हैं, सत्यापित नहीं।",
  noSpecies: "कोई प्रजाति चुनी नहीं गई",
  defaultName: "पौधा",
  advice: {
    moisture: {
      low: { title: "पौधे को पानी दें", detail: "मिट्टी इस प्रजाति की पसंद से ज़्यादा सूखी है।" },
      high: { title: "मिट्टी को सूखने दें", detail: "पानी देना रोकें और जल-निकासी जाँचें।" },
    },
    temperature: {
      low: { title: "इसे गर्म जगह पर रखें", detail: "इसे ठंडी हवा और ठंडी खिड़कियों से दूर रखें।" },
      high: { title: "इसे गर्मी से दूर रखें", detail: "हीटर और दोपहर की सीधी धूप से बचाएँ।" },
    },
    illuminance: {
      low: { title: "इसे ज़्यादा रोशनी दें", detail: "इसे खिड़की के पास रखें या ग्रो लाइट लगाएँ।" },
      high: { title: "सीधी धूप से बचाएँ", detail: "इसे खिड़की से दूर रखें या पर्दे का उपयोग करें।" },
    },
    conductivity: {
      low: { title: "हल्का उर्वरक दें", detail: "मिट्टी में पोषक तत्वों का स्तर कम है।" },
      high: { title: "मिट्टी को पानी से धोएँ", detail: "स्तर घटने तक उर्वरक देना रोकें।" },
    },
  },
  editor: {
    name: "पौधे का नाम",
    species: "प्रजाति",
    image: "फ़ोटो (चित्र चुनें या अपलोड करें)",
    moisture: "मिट्टी की नमी का सेंसर",
    temperature: "तापमान सेंसर",
    illuminance: "रोशनी का सेंसर",
    conductivity: "पोषक तत्व (चालकता) सेंसर",
    battery: "सेंसर की बैटरी",
  },
};
