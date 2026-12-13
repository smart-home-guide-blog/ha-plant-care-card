import type { Strings } from "./types.ts";

export const ru: Strings = {
  rtl: false,
  labels: {
    moisture: "Влажность почвы",
    temperature: "Температура",
    illuminance: "Свет",
    conductivity: "Питательные вещества (EC)",
    battery: "Батарея",
  },
  status: { ok: "в норме", low: "ниже нормы", high: "выше нормы", noReading: "нет показаний", noData: "нет данных" },
  showHistory: "показать историю",
  ideal: "идеально",
  atLeast: "не менее",
  upTo: "до",
  noSpeciesData: "нет данных о виде",
  pickSpecies: "Выберите вид растения в редакторе карточки, чтобы сравнить.",
  noReadings: "Пока нет показаний для сравнения.",
  allGood: "Всё хорошо. Условия подходят этому виду.",
  partial: "Проверено {checked} из {total}, всё хорошо. У остальных нет данных о виде или показаний.",
  issues: {
    one: "1 пункт требует внимания.",
    few: "{n} пункта требуют внимания.",
    other: "{n} пунктов требуют внимания.",
  },
  sensorBattery: "Батарея датчика",
  source: "Источник",
  noSpecies: "Вид не выбран",
  defaultName: "Растение",
  loadingSpecies: "Загрузка данных о виде из Open Plantbook...",
  noIntegration: "Установите интеграцию Open Plantbook, чтобы получить диапазоны для вида.",
  lookupFailed: "Не удалось загрузить этот вид из Open Plantbook.",
  noResults: "В Open Plantbook нет подходящего вида.",
  advice: {
    moisture: {
      low: { title: "Полейте растение", detail: "Почва суше, чем нравится этому виду." },
      high: { title: "Дайте почве просохнуть", detail: "Не поливайте и проверьте дренаж." },
    },
    temperature: {
      low: { title: "Переставьте в тепло", detail: "Уберите от сквозняков и холодных окон." },
      high: { title: "Уберите подальше от тепла", detail: "Избегайте батарей и прямого полуденного солнца." },
    },
    illuminance: {
      low: { title: "Добавьте света", detail: "Поставьте ближе к окну или добавьте фитолампу." },
      high: { title: "Защитите от прямого солнца", detail: "Отодвиньте от окна или закройте шторой." },
    },
    conductivity: {
      low: { title: "Слегка подкормите", detail: "Уровень питательных веществ в почве низкий." },
      high: { title: "Промойте почву водой", detail: "Приостановите подкормку, пока уровень не снизится." },
    },
  },
  editor: {
    name: "Название растения",
    species: "Вид",
    image: "Фото (выберите или загрузите изображение)",
    moisture: "Датчик влажности почвы",
    temperature: "Датчик температуры",
    illuminance: "Датчик освещённости",
    conductivity: "Датчик питательных веществ (электропроводность)",
    battery: "Батарея датчика",
    search: "Поиск в Open Plantbook",
  },
};
