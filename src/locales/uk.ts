import type { Strings } from "./types.ts";

export const uk: Strings = {
  rtl: false,
  labels: {
    moisture: "Вологість ґрунту",
    temperature: "Температура",
    illuminance: "Світло",
    conductivity: "Поживні речовини (EC)",
    battery: "Батарея",
  },
  status: { ok: "у нормі", low: "нижче норми", high: "вище норми", noReading: "немає показань", noData: "немає даних" },
  showHistory: "показати історію",
  ideal: "ідеально",
  atLeast: "не менше",
  upTo: "до",
  noSpeciesData: "немає даних про вид",
  pickSpecies: "Виберіть вид рослини в редакторі картки, щоб порівняти.",
  noReadings: "Поки немає показань для порівняння.",
  allGood: "Усе добре. Умови підходять цьому виду.",
  partial: "Перевірено {checked} із {total}, усе добре. В решти немає даних про вид або показань.",
  issues: {
    one: "1 пункт потребує уваги.",
    few: "{n} пункти потребують уваги.",
    other: "{n} пунктів потребують уваги.",
  },
  sensorBattery: "Батарея датчика",
  source: "Джерело",
  noSpecies: "Вид не вибрано",
  defaultName: "Рослина",
  loadingSpecies: "Завантаження даних про вид з Open Plantbook...",
  noIntegration: "Встановіть інтеграцію Open Plantbook, щоб отримати діапазони для виду.",
  lookupFailed: "Не вдалося завантажити цей вид з Open Plantbook.",
  noResults: "В Open Plantbook немає відповідного виду.",
  advice: {
    moisture: {
      low: { title: "Полийте рослину", detail: "Ґрунт сухіший, ніж подобається цьому виду." },
      high: { title: "Дайте ґрунту підсохнути", detail: "Не поливайте й перевірте дренаж." },
    },
    temperature: {
      low: { title: "Перенесіть у тепліше місце", detail: "Тримайте подалі від протягів і холодних вікон." },
      high: { title: "Відсуньте від тепла", detail: "Уникайте батарей і прямого полуденного сонця." },
    },
    illuminance: {
      low: { title: "Додайте світла", detail: "Поставте ближче до вікна або додайте фітолампу." },
      high: { title: "Захистіть від прямого сонця", detail: "Відсуньте від вікна або зачиніть штору." },
    },
    conductivity: {
      low: { title: "Злегка підживіть", detail: "Рівень поживних речовин у ґрунті низький." },
      high: { title: "Промийте ґрунт водою", detail: "Призупиніть підживлення, доки рівень не знизиться." },
    },
  },
  editor: {
    name: "Назва рослини",
    species: "Вид",
    image: "Фото (виберіть або завантажте зображення)",
    moisture: "Датчик вологості ґрунту",
    temperature: "Датчик температури",
    illuminance: "Датчик освітленості",
    conductivity: "Датчик поживних речовин (електропровідність)",
    battery: "Батарея датчика",
    search: "Пошук в Open Plantbook",
  },
};
