import type { Strings } from "./types.ts";

export const ar: Strings = {
  rtl: true,
  labels: {
    moisture: "رطوبة التربة",
    temperature: "درجة الحرارة",
    illuminance: "الضوء",
    conductivity: "العناصر الغذائية (EC)",
    battery: "البطارية",
  },
  status: { ok: "جيد", low: "منخفض", high: "مرتفع", noReading: "لا توجد قراءة", noData: "لا توجد بيانات" },
  showHistory: "عرض السجل",
  ideal: "المثالي",
  atLeast: "على الأقل",
  upTo: "حتى",
  noSpeciesData: "لا توجد بيانات للنوع",
  pickSpecies: "اختر نوعًا نباتيًا في محرر البطاقة للمقارنة.",
  noReadings: "لا توجد قراءات للمقارنة بعد.",
  allGood: "كل شيء على ما يرام. الظروف مناسبة لهذا النوع.",
  partial: "تم فحص {checked} من {total}، وكل شيء على ما يرام. الباقي بلا بيانات للنوع أو قراءة.",
  issues: {
    one: "عنصر واحد يحتاج إلى انتباه.",
    two: "عنصران يحتاجان إلى انتباه.",
    few: "{n} عناصر تحتاج إلى انتباه.",
    other: "{n} عنصرًا يحتاج إلى انتباه.",
  },
  sensorBattery: "بطارية المستشعر",
  source: "المصدر",
  noSpecies: "لم يتم اختيار نوع",
  defaultName: "نبتة",
  loadingSpecies: "جارٍ تحميل بيانات النوع من Open Plantbook...",
  noIntegration: "ثبّت تكامل Open Plantbook للحصول على نطاقات النوع.",
  lookupFailed: "تعذّر تحميل هذا النوع من Open Plantbook.",
  noResults: "لا يوجد نوع مطابق في Open Plantbook.",
  lightAverage: "متوسط ضوء النهار",
  lightNoStats:
    "يُقيَّم الضوء بحسب المتوسطات اليومية والأسبوعية والشهرية. لا تتوفر لهذا المستشعر إحصاءات طويلة الأمد بعد.",
  advice: {
    moisture: {
      low: { title: "اسقِ النبتة", detail: "التربة أجفّ مما يفضّله هذا النوع." },
      high: { title: "اترك التربة تجفّ", detail: "أوقف الري وتحقق من الصرف." },
    },
    temperature: {
      low: { title: "انقلها إلى مكان أدفأ", detail: "أبعدها عن تيارات الهواء والنوافذ الباردة." },
      high: { title: "أبعدها عن الحرارة", detail: "تجنّب المشعّات وأشعة شمس الظهيرة المباشرة." },
    },
    illuminance: {
      low: { title: "امنحها مزيدًا من الضوء", detail: "قرّبها من نافذة أو أضف مصباح نمو." },
      high: { title: "احمها من أشعة الشمس المباشرة", detail: "أبعدها عن النافذة أو استخدم ستارة." },
    },
    conductivity: {
      low: { title: "سمّدها بخفة", detail: "مستوى العناصر الغذائية في التربة منخفض." },
      high: { title: "اغسل التربة بالماء", detail: "أوقف التسميد حتى ينخفض المستوى." },
    },
  },
  editor: {
    name: "اسم النبتة",
    species: "النوع",
    image: "صورة (اختر صورة أو ارفعها)",
    moisture: "مستشعر رطوبة التربة",
    temperature: "مستشعر درجة الحرارة",
    illuminance: "مستشعر الضوء",
    conductivity: "مستشعر العناصر الغذائية (الموصلية)",
    battery: "بطارية المستشعر",
    search: "ابحث في Open Plantbook",
  },
};
