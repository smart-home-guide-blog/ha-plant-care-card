import type { Strings } from "./types.ts";

export const bn: Strings = {
  rtl: false,
  labels: {
    moisture: "মাটির আর্দ্রতা",
    temperature: "তাপমাত্রা",
    illuminance: "আলো",
    conductivity: "পুষ্টি (EC)",
    battery: "ব্যাটারি",
  },
  status: { ok: "ঠিক আছে", low: "কম", high: "বেশি", noReading: "রিডিং নেই", noData: "তথ্য নেই" },
  showHistory: "ইতিহাস দেখুন",
  ideal: "আদর্শ",
  atLeast: "কমপক্ষে",
  upTo: "সর্বোচ্চ",
  noSpeciesData: "প্রজাতির তথ্য নেই",
  pickSpecies: "তুলনা করতে কার্ড এডিটরে একটি প্রজাতি বেছে নিন।",
  noReadings: "তুলনা করার মতো কোনো রিডিং এখনও নেই।",
  allGood: "সব ঠিক আছে। পরিবেশ এই প্রজাতির উপযোগী।",
  partial: "{total}টির মধ্যে {checked}টি যাচাই হয়েছে, সব ঠিক আছে। বাকিগুলোর প্রজাতির তথ্য বা রিডিং নেই।",
  issues: { one: "১টি বিষয়ে মনোযোগ দরকার।", other: "{n}টি বিষয়ে মনোযোগ দরকার।" },
  sensorBattery: "সেন্সরের ব্যাটারি",
  source: "উৎস",
  exampleValues: "প্রজাতির সীমা উদাহরণ মাত্র, যাচাই করা নয়।",
  noSpecies: "কোনো প্রজাতি বাছা হয়নি",
  defaultName: "গাছ",
  advice: {
    moisture: {
      low: { title: "গাছে পানি দিন", detail: "এই প্রজাতির পছন্দের চেয়ে মাটি বেশি শুকনো।" },
      high: { title: "মাটি শুকাতে দিন", detail: "পানি দেওয়া বন্ধ রাখুন এবং নিষ্কাশন দেখুন।" },
    },
    temperature: {
      low: { title: "গরম জায়গায় সরান", detail: "ঠান্ডা বাতাস ও ঠান্ডা জানালা থেকে দূরে রাখুন।" },
      high: { title: "তাপ থেকে দূরে সরান", detail: "হিটার ও দুপুরের সরাসরি রোদ এড়িয়ে চলুন।" },
    },
    illuminance: {
      low: { title: "আরও আলো দিন", detail: "জানালার কাছে সরান বা গ্রো লাইট লাগান।" },
      high: { title: "সরাসরি রোদ থেকে আড়াল করুন", detail: "জানালা থেকে সরান বা পর্দা ব্যবহার করুন।" },
    },
    conductivity: {
      low: { title: "অল্প সার দিন", detail: "মাটিতে পুষ্টির মাত্রা কম।" },
      high: { title: "মাটি পানি দিয়ে ধুয়ে দিন", detail: "মাত্রা কমা পর্যন্ত সার দেওয়া বন্ধ রাখুন।" },
    },
  },
  editor: {
    name: "গাছের নাম",
    species: "প্রজাতি",
    image: "ছবি (একটি ছবি বেছে নিন বা আপলোড করুন)",
    moisture: "মাটির আর্দ্রতা সেন্সর",
    temperature: "তাপমাত্রা সেন্সর",
    illuminance: "আলোর সেন্সর",
    conductivity: "পুষ্টি (পরিবাহিতা) সেন্সর",
    battery: "সেন্সরের ব্যাটারি",
  },
};
