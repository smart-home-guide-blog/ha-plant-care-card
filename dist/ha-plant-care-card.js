"use strict";
(() => {
  // src/locales/ar.ts
  var ar = {
    rtl: true,
    labels: {
      moisture: "رطوبة التربة",
      temperature: "درجة الحرارة",
      illuminance: "الضوء",
      conductivity: "العناصر الغذائية (EC)",
      battery: "البطارية"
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
      other: "{n} عنصرًا يحتاج إلى انتباه."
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
    lightNoStats: "يُقيَّم الضوء بحسب المتوسطات اليومية والأسبوعية والشهرية. لا تتوفر لهذا المستشعر إحصاءات طويلة الأمد بعد.",
    advice: {
      moisture: {
        low: { title: "اسقِ النبتة", detail: "التربة أجفّ مما يفضّله هذا النوع." },
        high: { title: "اترك التربة تجفّ", detail: "أوقف الري وتحقق من الصرف." }
      },
      temperature: {
        low: { title: "انقلها إلى مكان أدفأ", detail: "أبعدها عن تيارات الهواء والنوافذ الباردة." },
        high: { title: "أبعدها عن الحرارة", detail: "تجنّب المشعّات وأشعة شمس الظهيرة المباشرة." }
      },
      illuminance: {
        low: { title: "امنحها مزيدًا من الضوء", detail: "قرّبها من نافذة أو أضف مصباح نمو." },
        high: { title: "احمها من أشعة الشمس المباشرة", detail: "أبعدها عن النافذة أو استخدم ستارة." }
      },
      conductivity: {
        low: { title: "سمّدها بخفة", detail: "مستوى العناصر الغذائية في التربة منخفض." },
        high: { title: "اغسل التربة بالماء", detail: "أوقف التسميد حتى ينخفض المستوى." }
      }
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
      search: "ابحث في Open Plantbook"
    }
  };

  // src/locales/bn.ts
  var bn = {
    rtl: false,
    labels: {
      moisture: "মাটির আর্দ্রতা",
      temperature: "তাপমাত্রা",
      illuminance: "আলো",
      conductivity: "পুষ্টি (EC)",
      battery: "ব্যাটারি"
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
    noSpecies: "কোনো প্রজাতি বাছা হয়নি",
    defaultName: "গাছ",
    loadingSpecies: "Open Plantbook থেকে প্রজাতির তথ্য লোড হচ্ছে...",
    noIntegration: "প্রজাতির সীমা পেতে Open Plantbook ইন্টিগ্রেশন ইনস্টল করুন।",
    lookupFailed: "Open Plantbook থেকে এই প্রজাতি লোড করা যায়নি।",
    noResults: "Open Plantbook-এ মিল থাকা কোনো প্রজাতি নেই।",
    lightAverage: "দিনের আলোর গড়",
    lightNoStats: "আলো মূল্যায়ন করা হয় দৈনিক, সাপ্তাহিক ও মাসিক গড় দিয়ে। এই সেন্সরের এখনও দীর্ঘমেয়াদি পরিসংখ্যান নেই।",
    advice: {
      moisture: {
        low: { title: "গাছে পানি দিন", detail: "এই প্রজাতির পছন্দের চেয়ে মাটি বেশি শুকনো।" },
        high: { title: "মাটি শুকাতে দিন", detail: "পানি দেওয়া বন্ধ রাখুন এবং নিষ্কাশন দেখুন।" }
      },
      temperature: {
        low: { title: "গরম জায়গায় সরান", detail: "ঠান্ডা বাতাস ও ঠান্ডা জানালা থেকে দূরে রাখুন।" },
        high: { title: "তাপ থেকে দূরে সরান", detail: "হিটার ও দুপুরের সরাসরি রোদ এড়িয়ে চলুন।" }
      },
      illuminance: {
        low: { title: "আরও আলো দিন", detail: "জানালার কাছে সরান বা গ্রো লাইট লাগান।" },
        high: { title: "সরাসরি রোদ থেকে আড়াল করুন", detail: "জানালা থেকে সরান বা পর্দা ব্যবহার করুন।" }
      },
      conductivity: {
        low: { title: "অল্প সার দিন", detail: "মাটিতে পুষ্টির মাত্রা কম।" },
        high: { title: "মাটি পানি দিয়ে ধুয়ে দিন", detail: "মাত্রা কমা পর্যন্ত সার দেওয়া বন্ধ রাখুন।" }
      }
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
      search: "Open Plantbook-এ খুঁজুন"
    }
  };

  // src/locales/de.ts
  var de = {
    rtl: false,
    labels: {
      moisture: "Bodenfeuchte",
      temperature: "Temperatur",
      illuminance: "Licht",
      conductivity: "Nährstoffe (EC)",
      battery: "Batterie"
    },
    status: { ok: "ok", low: "zu niedrig", high: "zu hoch", noReading: "kein Messwert", noData: "keine Daten" },
    showHistory: "Verlauf anzeigen",
    ideal: "ideal",
    atLeast: "mindestens",
    upTo: "bis",
    noSpeciesData: "keine Artdaten",
    pickSpecies: "Wähle im Karteneditor eine Pflanzenart zum Vergleichen.",
    noReadings: "Noch keine Messwerte zum Vergleichen.",
    allGood: "Alles gut. Die Bedingungen passen zu dieser Art.",
    partial: "{checked} von {total} geprüft, alles in Ordnung. Der Rest hat keine Artdaten oder keinen Messwert.",
    issues: { one: "1 Punkt braucht Aufmerksamkeit.", other: "{n} Punkte brauchen Aufmerksamkeit." },
    sensorBattery: "Sensorbatterie",
    source: "Quelle",
    noSpecies: "Keine Art ausgewählt",
    defaultName: "Pflanze",
    loadingSpecies: "Artdaten werden von Open Plantbook geladen ...",
    noIntegration: "Installiere die Open-Plantbook-Integration, um Artbereiche zu erhalten.",
    lookupFailed: "Diese Art konnte nicht von Open Plantbook geladen werden.",
    noResults: "Keine passende Art in Open Plantbook gefunden.",
    lightAverage: "Tageslicht-Durchschnitt",
    lightNoStats: "Licht wird nach Tages-, Wochen- und Monatsdurchschnitt beurteilt. Dieser Sensor hat noch keine Langzeitstatistik.",
    advice: {
      moisture: {
        low: { title: "Pflanze gießen", detail: "Die Erde ist trockener, als diese Art es mag." },
        high: { title: "Erde abtrocknen lassen", detail: "Nicht gießen und den Abfluss prüfen." }
      },
      temperature: {
        low: { title: "An einen wärmeren Ort stellen", detail: "Vor Zugluft und kalten Fenstern schützen." },
        high: { title: "Weg von der Wärme stellen", detail: "Heizkörper und pralle Mittagssonne meiden." }
      },
      illuminance: {
        low: { title: "Mehr Licht geben", detail: "Näher ans Fenster stellen oder eine Pflanzenlampe nutzen." },
        high: { title: "Vor direkter Sonne schützen", detail: "Weiter vom Fenster abrücken oder einen Vorhang nutzen." }
      },
      conductivity: {
        low: { title: "Leicht düngen", detail: "Der Nährstoffgehalt in der Erde ist niedrig." },
        high: { title: "Erde mit Wasser spülen", detail: "Düngen pausieren, bis der Wert sinkt." }
      }
    },
    editor: {
      name: "Pflanzenname",
      species: "Art",
      image: "Foto (Bild auswählen oder hochladen)",
      moisture: "Bodenfeuchte-Sensor",
      temperature: "Temperatursensor",
      illuminance: "Lichtsensor",
      conductivity: "Nährstoff-Sensor (Leitfähigkeit)",
      battery: "Sensorbatterie",
      search: "Open Plantbook durchsuchen"
    }
  };

  // src/locales/en.ts
  var en = {
    rtl: false,
    labels: {
      moisture: "Soil moisture",
      temperature: "Temperature",
      illuminance: "Light",
      conductivity: "Nutrients (EC)",
      battery: "Battery"
    },
    status: { ok: "ok", low: "low", high: "high", noReading: "no reading", noData: "no data" },
    showHistory: "show history",
    ideal: "ideal",
    atLeast: "at least",
    upTo: "up to",
    noSpeciesData: "no species data",
    pickSpecies: "Pick a species in the card editor to compare.",
    noReadings: "No readings to compare yet.",
    allGood: "All good. Conditions fit this species.",
    partial: "{checked} of {total} checked, all fine. The rest has no species data or no reading.",
    issues: { one: "1 thing needs attention.", other: "{n} things need attention." },
    sensorBattery: "Sensor battery",
    source: "Source",
    noSpecies: "No species selected",
    defaultName: "Plant",
    loadingSpecies: "Loading species data from Open Plantbook...",
    noIntegration: "Install the Open Plantbook integration to get species ranges.",
    lookupFailed: "Could not load this species from Open Plantbook.",
    noResults: "No matching species in Open Plantbook.",
    lightAverage: "Daylight average",
    lightNoStats: "Light is judged on daily, weekly and monthly averages. This sensor has no long-term statistics yet.",
    advice: {
      moisture: {
        low: { title: "Water the plant", detail: "The soil is drier than this species likes." },
        high: { title: "Let the soil dry out", detail: "Hold off watering and check drainage." }
      },
      temperature: {
        low: { title: "Move it somewhere warmer", detail: "Keep it away from drafts and cold windows." },
        high: { title: "Move it away from heat", detail: "Avoid radiators and direct midday sun." }
      },
      illuminance: {
        low: { title: "Give it more light", detail: "Move it closer to a window or add a grow light." },
        high: { title: "Shade it from direct sun", detail: "Move it back from the window or use a curtain." }
      },
      conductivity: {
        low: { title: "Fertilize lightly", detail: "Nutrient level in the soil is low." },
        high: { title: "Flush the soil with water", detail: "Pause fertilizer until the level drops." }
      }
    },
    editor: {
      name: "Plant name",
      species: "Species",
      image: "Photo (choose or upload an image)",
      moisture: "Soil moisture sensor",
      temperature: "Temperature sensor",
      illuminance: "Light sensor",
      conductivity: "Nutrients (conductivity) sensor",
      battery: "Sensor battery",
      search: "Search Open Plantbook"
    }
  };

  // src/locales/es.ts
  var es = {
    rtl: false,
    labels: {
      moisture: "Humedad del suelo",
      temperature: "Temperatura",
      illuminance: "Luz",
      conductivity: "Nutrientes (EC)",
      battery: "Batería"
    },
    status: { ok: "ok", low: "bajo", high: "alto", noReading: "sin lectura", noData: "sin datos" },
    showHistory: "ver historial",
    ideal: "ideal",
    atLeast: "al menos",
    upTo: "hasta",
    noSpeciesData: "sin datos de la especie",
    pickSpecies: "Elige una especie en el editor de la tarjeta para comparar.",
    noReadings: "Aún no hay lecturas para comparar.",
    allGood: "Todo bien. Las condiciones son adecuadas para esta especie.",
    partial: "{checked} de {total} comprobados, todo bien. El resto no tiene datos de la especie o lectura.",
    issues: { one: "1 cosa necesita atención.", other: "{n} cosas necesitan atención." },
    sensorBattery: "Batería del sensor",
    source: "Fuente",
    noSpecies: "Ninguna especie seleccionada",
    defaultName: "Planta",
    loadingSpecies: "Cargando datos de la especie desde Open Plantbook...",
    noIntegration: "Instala la integración Open Plantbook para obtener los rangos de la especie.",
    lookupFailed: "No se pudo cargar esta especie desde Open Plantbook.",
    noResults: "No hay ninguna especie que coincida en Open Plantbook.",
    lightAverage: "Promedio de luz diurna",
    lightNoStats: "La luz se juzga por promedios diarios, semanales y mensuales. Este sensor aún no tiene estadísticas a largo plazo.",
    advice: {
      moisture: {
        low: { title: "Riega la planta", detail: "El suelo está más seco de lo que le gusta a esta especie." },
        high: { title: "Deja que el suelo se seque", detail: "Espera para regar y revisa el drenaje." }
      },
      temperature: {
        low: {
          title: "Ponla en un lugar más cálido",
          detail: "Aléjala de las corrientes de aire y de las ventanas frías."
        },
        high: { title: "Aléjala del calor", detail: "Evita los radiadores y el sol directo del mediodía." }
      },
      illuminance: {
        low: { title: "Dale más luz", detail: "Acércala a una ventana o añade una lámpara de cultivo." },
        high: { title: "Protégela del sol directo", detail: "Aléjala de la ventana o usa una cortina." }
      },
      conductivity: {
        low: { title: "Abona ligeramente", detail: "El nivel de nutrientes del suelo es bajo." },
        high: { title: "Lava el suelo con agua", detail: "Pausa el abono hasta que baje el nivel." }
      }
    },
    editor: {
      name: "Nombre de la planta",
      species: "Especie",
      image: "Foto (elige o sube una imagen)",
      moisture: "Sensor de humedad del suelo",
      temperature: "Sensor de temperatura",
      illuminance: "Sensor de luz",
      conductivity: "Sensor de nutrientes (conductividad)",
      battery: "Batería del sensor",
      search: "Buscar en Open Plantbook"
    }
  };

  // src/locales/fr.ts
  var fr = {
    rtl: false,
    labels: {
      moisture: "Humidité du sol",
      temperature: "Température",
      illuminance: "Lumière",
      conductivity: "Nutriments (EC)",
      battery: "Batterie"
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
    lightNoStats: "La lumière est jugée sur des moyennes quotidiennes, hebdomadaires et mensuelles. Ce capteur n'a pas encore de statistiques à long terme.",
    advice: {
      moisture: {
        low: { title: "Arrosez la plante", detail: "Le sol est plus sec que ce que cette espèce apprécie." },
        high: { title: "Laissez le sol sécher", detail: "Arrêtez d'arroser et vérifiez le drainage." }
      },
      temperature: {
        low: {
          title: "Placez-la dans un endroit plus chaud",
          detail: "Éloignez-la des courants d'air et des fenêtres froides."
        },
        high: { title: "Éloignez-la de la chaleur", detail: "Évitez les radiateurs et le plein soleil de midi." }
      },
      illuminance: {
        low: {
          title: "Donnez-lui plus de lumière",
          detail: "Rapprochez-la d'une fenêtre ou ajoutez une lampe de culture."
        },
        high: { title: "Protégez-la du soleil direct", detail: "Éloignez-la de la fenêtre ou utilisez un rideau." }
      },
      conductivity: {
        low: { title: "Fertilisez légèrement", detail: "Le niveau de nutriments dans le sol est bas." },
        high: { title: "Rincez le sol à l'eau", detail: "Suspendez l'engrais jusqu'à ce que le niveau baisse." }
      }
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
      search: "Rechercher dans Open Plantbook"
    }
  };

  // src/locales/hi.ts
  var hi = {
    rtl: false,
    labels: {
      moisture: "मिट्टी की नमी",
      temperature: "तापमान",
      illuminance: "रोशनी",
      conductivity: "पोषक तत्व (EC)",
      battery: "बैटरी"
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
    noSpecies: "कोई प्रजाति चुनी नहीं गई",
    defaultName: "पौधा",
    loadingSpecies: "Open Plantbook से प्रजाति का डेटा लोड हो रहा है...",
    noIntegration: "प्रजाति की सीमाएँ पाने के लिए Open Plantbook इंटीग्रेशन इंस्टॉल करें।",
    lookupFailed: "यह प्रजाति Open Plantbook से लोड नहीं हो सकी।",
    noResults: "Open Plantbook में कोई मेल खाती प्रजाति नहीं मिली।",
    lightAverage: "दिन के उजाले का औसत",
    lightNoStats: "रोशनी का आकलन दैनिक, साप्ताहिक और मासिक औसत से होता है। इस सेंसर के पास अभी दीर्घकालिक आँकड़े नहीं हैं।",
    advice: {
      moisture: {
        low: { title: "पौधे को पानी दें", detail: "मिट्टी इस प्रजाति की पसंद से ज़्यादा सूखी है।" },
        high: { title: "मिट्टी को सूखने दें", detail: "पानी देना रोकें और जल-निकासी जाँचें।" }
      },
      temperature: {
        low: { title: "इसे गर्म जगह पर रखें", detail: "इसे ठंडी हवा और ठंडी खिड़कियों से दूर रखें।" },
        high: { title: "इसे गर्मी से दूर रखें", detail: "हीटर और दोपहर की सीधी धूप से बचाएँ।" }
      },
      illuminance: {
        low: { title: "इसे ज़्यादा रोशनी दें", detail: "इसे खिड़की के पास रखें या ग्रो लाइट लगाएँ।" },
        high: { title: "सीधी धूप से बचाएँ", detail: "इसे खिड़की से दूर रखें या पर्दे का उपयोग करें।" }
      },
      conductivity: {
        low: { title: "हल्का उर्वरक दें", detail: "मिट्टी में पोषक तत्वों का स्तर कम है।" },
        high: { title: "मिट्टी को पानी से धोएँ", detail: "स्तर घटने तक उर्वरक देना रोकें।" }
      }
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
      search: "Open Plantbook में खोजें"
    }
  };

  // src/locales/id.ts
  var id = {
    rtl: false,
    labels: {
      moisture: "Kelembapan tanah",
      temperature: "Suhu",
      illuminance: "Cahaya",
      conductivity: "Nutrisi (EC)",
      battery: "Baterai"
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
    lightNoStats: "Cahaya dinilai dari rata-rata harian, mingguan, dan bulanan. Sensor ini belum memiliki statistik jangka panjang.",
    advice: {
      moisture: {
        low: { title: "Siram tanamannya", detail: "Tanah lebih kering daripada yang disukai spesies ini." },
        high: { title: "Biarkan tanah mengering", detail: "Tahan penyiraman dan periksa drainase." }
      },
      temperature: {
        low: { title: "Pindahkan ke tempat lebih hangat", detail: "Jauhkan dari angin dan jendela yang dingin." },
        high: { title: "Jauhkan dari panas", detail: "Hindari radiator dan sinar matahari langsung siang hari." }
      },
      illuminance: {
        low: { title: "Beri lebih banyak cahaya", detail: "Dekatkan ke jendela atau tambahkan lampu tanaman." },
        high: { title: "Lindungi dari matahari langsung", detail: "Jauhkan dari jendela atau pakai tirai." }
      },
      conductivity: {
        low: { title: "Beri pupuk secukupnya", detail: "Kadar nutrisi di tanah rendah." },
        high: { title: "Bilas tanah dengan air", detail: "Hentikan pemupukan sampai kadarnya turun." }
      }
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
      search: "Cari di Open Plantbook"
    }
  };

  // src/locales/it.ts
  var it = {
    rtl: false,
    labels: {
      moisture: "Umidità del terreno",
      temperature: "Temperatura",
      illuminance: "Luce",
      conductivity: "Nutrienti (EC)",
      battery: "Batteria"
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
    lightNoStats: "La luce viene valutata sulle medie giornaliere, settimanali e mensili. Questo sensore non ha ancora statistiche a lungo termine.",
    advice: {
      moisture: {
        low: { title: "Innaffia la pianta", detail: "Il terreno è più asciutto di quanto piaccia a questa specie." },
        high: { title: "Lascia asciugare il terreno", detail: "Sospendi l'irrigazione e controlla il drenaggio." }
      },
      temperature: {
        low: { title: "Spostala in un posto più caldo", detail: "Tienila lontana da correnti d'aria e finestre fredde." },
        high: { title: "Allontanala dal calore", detail: "Evita termosifoni e sole diretto di mezzogiorno." }
      },
      illuminance: {
        low: { title: "Dalle più luce", detail: "Avvicinala a una finestra o aggiungi una lampada per piante." },
        high: { title: "Proteggila dal sole diretto", detail: "Allontanala dalla finestra o usa una tenda." }
      },
      conductivity: {
        low: { title: "Concima leggermente", detail: "Il livello di nutrienti nel terreno è basso." },
        high: { title: "Lava il terreno con acqua", detail: "Sospendi la concimazione finché il livello non scende." }
      }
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
      search: "Cerca in Open Plantbook"
    }
  };

  // src/locales/ja.ts
  var ja = {
    rtl: false,
    labels: {
      moisture: "土壌水分",
      temperature: "温度",
      illuminance: "光",
      conductivity: "栄養分(EC)",
      battery: "バッテリー"
    },
    status: { ok: "良好", low: "低い", high: "高い", noReading: "測定値なし", noData: "データなし" },
    showHistory: "履歴を表示",
    ideal: "適正",
    atLeast: "最低",
    upTo: "最大",
    noSpeciesData: "品種データなし",
    pickSpecies: "比較するには、カードエディターで植物の種類を選んでください。",
    noReadings: "比較できる測定値がまだありません。",
    allGood: "問題ありません。この植物に合った環境です。",
    partial: "{total}件中{checked}件を確認、問題ありません。残りは品種データまたは測定値がありません。",
    issues: { other: "{n}件に注意が必要です。" },
    sensorBattery: "センサーのバッテリー",
    source: "出典",
    noSpecies: "品種が選択されていません",
    defaultName: "植物",
    loadingSpecies: "Open Plantbook から品種データを読み込み中...",
    noIntegration: "品種の範囲を取得するには Open Plantbook 連携をインストールしてください。",
    lookupFailed: "この品種を Open Plantbook から読み込めませんでした。",
    noResults: "Open Plantbook に該当する品種がありません。",
    lightAverage: "日中の平均照度",
    lightNoStats: "光は日・週・月ごとの平均で判定します。このセンサーにはまだ長期統計がありません。",
    advice: {
      moisture: {
        low: { title: "水をあげましょう", detail: "土がこの品種の好みより乾いています。" },
        high: { title: "土を乾かしましょう", detail: "水やりを控えて、水はけを確認してください。" }
      },
      temperature: {
        low: { title: "暖かい場所へ移しましょう", detail: "すきま風や冷たい窓から離してください。" },
        high: { title: "熱源から遠ざけましょう", detail: "暖房器具や真昼の直射日光を避けてください。" }
      },
      illuminance: {
        low: { title: "もっと光を当てましょう", detail: "窓に近づけるか、植物用ライトを追加してください。" },
        high: { title: "直射日光を避けましょう", detail: "窓から離すか、カーテンを使ってください。" }
      },
      conductivity: {
        low: { title: "軽く肥料をあげましょう", detail: "土の中の栄養分が少なくなっています。" },
        high: { title: "土を水で洗い流しましょう", detail: "数値が下がるまで肥料を控えてください。" }
      }
    },
    editor: {
      name: "植物の名前",
      species: "品種",
      image: "写真(画像を選択またはアップロード)",
      moisture: "土壌水分センサー",
      temperature: "温度センサー",
      illuminance: "光センサー",
      conductivity: "栄養分(電気伝導度)センサー",
      battery: "センサーのバッテリー",
      search: "Open Plantbook を検索"
    }
  };

  // src/locales/ko.ts
  var ko = {
    rtl: false,
    labels: {
      moisture: "토양 수분",
      temperature: "온도",
      illuminance: "빛",
      conductivity: "영양분(EC)",
      battery: "배터리"
    },
    status: { ok: "양호", low: "낮음", high: "높음", noReading: "측정값 없음", noData: "데이터 없음" },
    showHistory: "기록 보기",
    ideal: "적정",
    atLeast: "최소",
    upTo: "최대",
    noSpeciesData: "품종 데이터 없음",
    pickSpecies: "비교하려면 카드 편집기에서 식물 종류를 선택하세요.",
    noReadings: "비교할 측정값이 아직 없습니다.",
    allGood: "모두 좋아요. 이 식물에 맞는 환경입니다.",
    partial: "{total}개 중 {checked}개 확인, 모두 좋아요. 나머지는 품종 데이터나 측정값이 없습니다.",
    issues: { other: "{n}가지 항목에 주의가 필요합니다." },
    sensorBattery: "센서 배터리",
    source: "출처",
    noSpecies: "선택된 품종 없음",
    defaultName: "식물",
    loadingSpecies: "Open Plantbook에서 품종 데이터를 불러오는 중...",
    noIntegration: "품종 범위를 가져오려면 Open Plantbook 통합 구성요소를 설치하세요.",
    lookupFailed: "Open Plantbook에서 이 품종을 불러오지 못했습니다.",
    noResults: "Open Plantbook에 일치하는 품종이 없습니다.",
    lightAverage: "낮 시간 평균 조도",
    lightNoStats: "빛은 일별, 주별, 월별 평균으로 판단합니다. 이 센서에는 아직 장기 통계가 없습니다.",
    advice: {
      moisture: {
        low: { title: "물을 주세요", detail: "흙이 이 품종이 좋아하는 것보다 건조합니다." },
        high: { title: "흙을 말려 주세요", detail: "물주기를 멈추고 배수를 확인하세요." }
      },
      temperature: {
        low: { title: "더 따뜻한 곳으로 옮기세요", detail: "외풍과 차가운 창가를 피하세요." },
        high: { title: "열원에서 멀리 두세요", detail: "난방기구와 한낮의 직사광선을 피하세요." }
      },
      illuminance: {
        low: { title: "빛을 더 주세요", detail: "창가에 가까이 두거나 식물 조명을 추가하세요." },
        high: { title: "직사광선을 피해 주세요", detail: "창에서 멀리 두거나 커튼을 사용하세요." }
      },
      conductivity: {
        low: { title: "비료를 조금 주세요", detail: "흙의 영양분 수준이 낮습니다." },
        high: { title: "흙을 물로 씻어 내세요", detail: "수치가 내려갈 때까지 비료를 멈추세요." }
      }
    },
    editor: {
      name: "식물 이름",
      species: "품종",
      image: "사진(이미지 선택 또는 업로드)",
      moisture: "토양 수분 센서",
      temperature: "온도 센서",
      illuminance: "빛 센서",
      conductivity: "영양분(전도도) 센서",
      battery: "센서 배터리",
      search: "Open Plantbook 검색"
    }
  };

  // src/locales/nl.ts
  var nl = {
    rtl: false,
    labels: {
      moisture: "Bodemvocht",
      temperature: "Temperatuur",
      illuminance: "Licht",
      conductivity: "Voedingsstoffen (EC)",
      battery: "Batterij"
    },
    status: { ok: "ok", low: "te laag", high: "te hoog", noReading: "geen meting", noData: "geen gegevens" },
    showHistory: "geschiedenis tonen",
    ideal: "ideaal",
    atLeast: "minstens",
    upTo: "tot",
    noSpeciesData: "geen soortgegevens",
    pickSpecies: "Kies een soort in de kaarteditor om te vergelijken.",
    noReadings: "Nog geen metingen om te vergelijken.",
    allGood: "Alles goed. De omstandigheden passen bij deze soort.",
    partial: "{checked} van {total} gecontroleerd, alles goed. De rest heeft geen soortgegevens of meting.",
    issues: { one: "1 ding heeft aandacht nodig.", other: "{n} dingen hebben aandacht nodig." },
    sensorBattery: "Sensorbatterij",
    source: "Bron",
    noSpecies: "Geen soort gekozen",
    defaultName: "Plant",
    loadingSpecies: "Soortgegevens laden uit Open Plantbook...",
    noIntegration: "Installeer de Open Plantbook-integratie om de bereiken van de soort te krijgen.",
    lookupFailed: "Deze soort kon niet uit Open Plantbook worden geladen.",
    noResults: "Geen overeenkomende soort in Open Plantbook.",
    lightAverage: "Daglichtgemiddelde",
    lightNoStats: "Licht wordt beoordeeld op dag-, week- en maandgemiddelden. Deze sensor heeft nog geen langetermijnstatistieken.",
    advice: {
      moisture: {
        low: { title: "Geef de plant water", detail: "De grond is droger dan deze soort fijn vindt." },
        high: { title: "Laat de grond opdrogen", detail: "Wacht met water geven en controleer de afvoer." }
      },
      temperature: {
        low: { title: "Zet hem ergens warmer", detail: "Houd hem uit de tocht en weg van koude ramen." },
        high: { title: "Zet hem weg van warmte", detail: "Vermijd radiatoren en felle middagzon." }
      },
      illuminance: {
        low: { title: "Geef hem meer licht", detail: "Zet hem dichter bij een raam of gebruik een kweeklamp." },
        high: { title: "Bescherm tegen directe zon", detail: "Zet hem verder van het raam of gebruik een gordijn." }
      },
      conductivity: {
        low: { title: "Geef een lichte bemesting", detail: "Het voedingsniveau in de grond is laag." },
        high: { title: "Spoel de grond met water", detail: "Pauzeer de bemesting tot het niveau daalt." }
      }
    },
    editor: {
      name: "Plantnaam",
      species: "Soort",
      image: "Foto (kies of upload een afbeelding)",
      moisture: "Bodemvochtsensor",
      temperature: "Temperatuursensor",
      illuminance: "Lichtsensor",
      conductivity: "Voedingssensor (geleidbaarheid)",
      battery: "Sensorbatterij",
      search: "Zoeken in Open Plantbook"
    }
  };

  // src/locales/pl.ts
  var pl = {
    rtl: false,
    labels: {
      moisture: "Wilgotność gleby",
      temperature: "Temperatura",
      illuminance: "Światło",
      conductivity: "Składniki odżywcze (EC)",
      battery: "Bateria"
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
    lightNoStats: "Światło oceniamy według średniej dobowej, tygodniowej i miesięcznej. Ten czujnik nie ma jeszcze statystyk długoterminowych.",
    advice: {
      moisture: {
        low: { title: "Podlej roślinę", detail: "Gleba jest suchsza, niż lubi ten gatunek." },
        high: { title: "Pozwól glebie przeschnąć", detail: "Wstrzymaj podlewanie i sprawdź drenaż." }
      },
      temperature: {
        low: { title: "Przenieś w cieplejsze miejsce", detail: "Trzymaj z dala od przeciągów i zimnych okien." },
        high: { title: "Przenieś z dala od ciepła", detail: "Unikaj kaloryferów i ostrego południowego słońca." }
      },
      illuminance: {
        low: { title: "Daj więcej światła", detail: "Przesuń bliżej okna albo dodaj lampę do roślin." },
        high: { title: "Osłoń przed ostrym słońcem", detail: "Odsuń od okna albo użyj zasłony." }
      },
      conductivity: {
        low: { title: "Lekko nawieź", detail: "Poziom składników odżywczych w glebie jest niski." },
        high: { title: "Przepłucz glebę wodą", detail: "Wstrzymaj nawożenie, aż poziom spadnie." }
      }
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
      search: "Szukaj w Open Plantbook"
    }
  };

  // src/locales/pt.ts
  var pt = {
    rtl: false,
    labels: {
      moisture: "Umidade do solo",
      temperature: "Temperatura",
      illuminance: "Luz",
      conductivity: "Nutrientes (EC)",
      battery: "Bateria"
    },
    status: { ok: "ok", low: "baixo", high: "alto", noReading: "sem leitura", noData: "sem dados" },
    showHistory: "ver histórico",
    ideal: "ideal",
    atLeast: "pelo menos",
    upTo: "até",
    noSpeciesData: "sem dados da espécie",
    pickSpecies: "Escolha uma espécie no editor do cartão para comparar.",
    noReadings: "Ainda não há leituras para comparar.",
    allGood: "Tudo certo. As condições combinam com esta espécie.",
    partial: "{checked} de {total} verificados, tudo certo. O restante não tem dados da espécie ou leitura.",
    issues: { one: "1 item precisa de atenção.", other: "{n} itens precisam de atenção." },
    sensorBattery: "Bateria do sensor",
    source: "Fonte",
    noSpecies: "Nenhuma espécie selecionada",
    defaultName: "Planta",
    loadingSpecies: "A carregar os dados da espécie do Open Plantbook...",
    noIntegration: "Instale a integração Open Plantbook para obter os intervalos da espécie.",
    lookupFailed: "Não foi possível carregar esta espécie do Open Plantbook.",
    noResults: "Nenhuma espécie correspondente no Open Plantbook.",
    lightAverage: "Média da luz diurna",
    lightNoStats: "A luz é avaliada por médias diárias, semanais e mensais. Este sensor ainda não tem estatísticas de longo prazo.",
    advice: {
      moisture: {
        low: { title: "Regue a planta", detail: "O solo está mais seco do que esta espécie gosta." },
        high: { title: "Deixe o solo secar", detail: "Pare de regar e verifique a drenagem." }
      },
      temperature: {
        low: { title: "Leve para um lugar mais quente", detail: "Mantenha longe de correntes de ar e janelas frias." },
        high: { title: "Afaste do calor", detail: "Evite aquecedores e o sol forte do meio-dia." }
      },
      illuminance: {
        low: { title: "Dê mais luz", detail: "Aproxime de uma janela ou use uma lâmpada de cultivo." },
        high: { title: "Proteja do sol direto", detail: "Afaste da janela ou use uma cortina." }
      },
      conductivity: {
        low: { title: "Adube de leve", detail: "O nível de nutrientes no solo está baixo." },
        high: { title: "Lave o solo com água", detail: "Pause a adubação até o nível baixar." }
      }
    },
    editor: {
      name: "Nome da planta",
      species: "Espécie",
      image: "Foto (escolha ou envie uma imagem)",
      moisture: "Sensor de umidade do solo",
      temperature: "Sensor de temperatura",
      illuminance: "Sensor de luz",
      conductivity: "Sensor de nutrientes (condutividade)",
      battery: "Bateria do sensor",
      search: "Pesquisar no Open Plantbook"
    }
  };

  // src/locales/ru.ts
  var ru = {
    rtl: false,
    labels: {
      moisture: "Влажность почвы",
      temperature: "Температура",
      illuminance: "Свет",
      conductivity: "Питательные вещества (EC)",
      battery: "Батарея"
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
      other: "{n} пунктов требуют внимания."
    },
    sensorBattery: "Батарея датчика",
    source: "Источник",
    noSpecies: "Вид не выбран",
    defaultName: "Растение",
    loadingSpecies: "Загрузка данных о виде из Open Plantbook...",
    noIntegration: "Установите интеграцию Open Plantbook, чтобы получить диапазоны для вида.",
    lookupFailed: "Не удалось загрузить этот вид из Open Plantbook.",
    noResults: "В Open Plantbook нет подходящего вида.",
    lightAverage: "Среднее дневное освещение",
    lightNoStats: "Свет оценивается по средним значениям за сутки, неделю и месяц. У этого датчика пока нет долговременной статистики.",
    advice: {
      moisture: {
        low: { title: "Полейте растение", detail: "Почва суше, чем нравится этому виду." },
        high: { title: "Дайте почве просохнуть", detail: "Не поливайте и проверьте дренаж." }
      },
      temperature: {
        low: { title: "Переставьте в тепло", detail: "Уберите от сквозняков и холодных окон." },
        high: { title: "Уберите подальше от тепла", detail: "Избегайте батарей и прямого полуденного солнца." }
      },
      illuminance: {
        low: { title: "Добавьте света", detail: "Поставьте ближе к окну или добавьте фитолампу." },
        high: { title: "Защитите от прямого солнца", detail: "Отодвиньте от окна или закройте шторой." }
      },
      conductivity: {
        low: { title: "Слегка подкормите", detail: "Уровень питательных веществ в почве низкий." },
        high: { title: "Промойте почву водой", detail: "Приостановите подкормку, пока уровень не снизится." }
      }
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
      search: "Поиск в Open Plantbook"
    }
  };

  // src/locales/tr.ts
  var tr = {
    rtl: false,
    labels: {
      moisture: "Toprak nemi",
      temperature: "Sıcaklık",
      illuminance: "Işık",
      conductivity: "Besin (EC)",
      battery: "Pil"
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
    lightNoStats: "Işık; günlük, haftalık ve aylık ortalamalara göre değerlendirilir. Bu sensörün henüz uzun vadeli istatistiği yok.",
    advice: {
      moisture: {
        low: { title: "Bitkiyi sulayın", detail: "Toprak, bu türün sevdiğinden daha kuru." },
        high: { title: "Toprağın kurumasını bekleyin", detail: "Sulamayı bırakın ve drenajı kontrol edin." }
      },
      temperature: {
        low: { title: "Daha sıcak bir yere alın", detail: "Cereyandan ve soğuk pencerelerden uzak tutun." },
        high: { title: "Sıcaktan uzaklaştırın", detail: "Kaloriferlerden ve öğle güneşinden kaçının." }
      },
      illuminance: {
        low: { title: "Daha fazla ışık verin", detail: "Pencereye yaklaştırın veya bitki lambası ekleyin." },
        high: { title: "Doğrudan güneşten koruyun", detail: "Pencereden uzaklaştırın veya perde kullanın." }
      },
      conductivity: {
        low: { title: "Hafifçe gübreleyin", detail: "Topraktaki besin seviyesi düşük." },
        high: { title: "Toprağı suyla yıkayın", detail: "Seviye düşene kadar gübrelemeye ara verin." }
      }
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
      search: "Open Plantbook'ta ara"
    }
  };

  // src/locales/uk.ts
  var uk = {
    rtl: false,
    labels: {
      moisture: "Вологість ґрунту",
      temperature: "Температура",
      illuminance: "Світло",
      conductivity: "Поживні речовини (EC)",
      battery: "Батарея"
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
      other: "{n} пунктів потребують уваги."
    },
    sensorBattery: "Батарея датчика",
    source: "Джерело",
    noSpecies: "Вид не вибрано",
    defaultName: "Рослина",
    loadingSpecies: "Завантаження даних про вид з Open Plantbook...",
    noIntegration: "Встановіть інтеграцію Open Plantbook, щоб отримати діапазони для виду.",
    lookupFailed: "Не вдалося завантажити цей вид з Open Plantbook.",
    noResults: "В Open Plantbook немає відповідного виду.",
    lightAverage: "Середнє денне освітлення",
    lightNoStats: "Світло оцінюється за середніми значеннями за добу, тиждень і місяць. Цей датчик ще не має довготривалої статистики.",
    advice: {
      moisture: {
        low: { title: "Полийте рослину", detail: "Ґрунт сухіший, ніж подобається цьому виду." },
        high: { title: "Дайте ґрунту підсохнути", detail: "Не поливайте й перевірте дренаж." }
      },
      temperature: {
        low: { title: "Перенесіть у тепліше місце", detail: "Тримайте подалі від протягів і холодних вікон." },
        high: { title: "Відсуньте від тепла", detail: "Уникайте батарей і прямого полуденного сонця." }
      },
      illuminance: {
        low: { title: "Додайте світла", detail: "Поставте ближче до вікна або додайте фітолампу." },
        high: { title: "Захистіть від прямого сонця", detail: "Відсуньте від вікна або зачиніть штору." }
      },
      conductivity: {
        low: { title: "Злегка підживіть", detail: "Рівень поживних речовин у ґрунті низький." },
        high: { title: "Промийте ґрунт водою", detail: "Призупиніть підживлення, доки рівень не знизиться." }
      }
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
      search: "Пошук в Open Plantbook"
    }
  };

  // src/locales/vi.ts
  var vi = {
    rtl: false,
    labels: {
      moisture: "Độ ẩm đất",
      temperature: "Nhiệt độ",
      illuminance: "Ánh sáng",
      conductivity: "Dinh dưỡng (EC)",
      battery: "Pin"
    },
    status: { ok: "tốt", low: "thấp", high: "cao", noReading: "chưa có số đo", noData: "chưa có dữ liệu" },
    showHistory: "xem lịch sử",
    ideal: "lý tưởng",
    atLeast: "tối thiểu",
    upTo: "tối đa",
    noSpeciesData: "chưa có dữ liệu về loài",
    pickSpecies: "Chọn một loài trong trình chỉnh sửa thẻ để so sánh.",
    noReadings: "Chưa có số đo nào để so sánh.",
    allGood: "Mọi thứ đều tốt. Điều kiện phù hợp với loài này.",
    partial: "Đã kiểm tra {checked}/{total}, mọi thứ đều tốt. Phần còn lại chưa có dữ liệu loài hoặc số đo.",
    issues: { other: "{n} mục cần chú ý." },
    sensorBattery: "Pin cảm biến",
    source: "Nguồn",
    noSpecies: "Chưa chọn loài",
    defaultName: "Cây",
    loadingSpecies: "Đang tải dữ liệu loài từ Open Plantbook...",
    noIntegration: "Hãy cài tích hợp Open Plantbook để lấy khoảng giá trị của loài.",
    lookupFailed: "Không thể tải loài này từ Open Plantbook.",
    noResults: "Không có loài phù hợp trong Open Plantbook.",
    lightAverage: "Trung bình ánh sáng ban ngày",
    lightNoStats: "Ánh sáng được đánh giá theo mức trung bình theo ngày, tuần và tháng. Cảm biến này chưa có thống kê dài hạn.",
    advice: {
      moisture: {
        low: { title: "Hãy tưới cây", detail: "Đất khô hơn mức loài này ưa thích." },
        high: { title: "Để đất khô bớt", detail: "Tạm ngừng tưới và kiểm tra thoát nước." }
      },
      temperature: {
        low: { title: "Chuyển đến nơi ấm hơn", detail: "Tránh gió lùa và cửa sổ lạnh." },
        high: { title: "Tránh xa nguồn nhiệt", detail: "Tránh lò sưởi và nắng gắt buổi trưa." }
      },
      illuminance: {
        low: { title: "Cho thêm ánh sáng", detail: "Đặt gần cửa sổ hơn hoặc dùng đèn trồng cây." },
        high: { title: "Che nắng trực tiếp", detail: "Dời xa cửa sổ hoặc dùng rèm." }
      },
      conductivity: {
        low: { title: "Bón phân nhẹ", detail: "Hàm lượng dinh dưỡng trong đất thấp." },
        high: { title: "Xả đất bằng nước", detail: "Ngừng bón phân cho đến khi mức giảm xuống." }
      }
    },
    editor: {
      name: "Tên cây",
      species: "Loài",
      image: "Ảnh (chọn hoặc tải ảnh lên)",
      moisture: "Cảm biến độ ẩm đất",
      temperature: "Cảm biến nhiệt độ",
      illuminance: "Cảm biến ánh sáng",
      conductivity: "Cảm biến dinh dưỡng (độ dẫn điện)",
      battery: "Pin cảm biến",
      search: "Tìm trong Open Plantbook"
    }
  };

  // src/locales/zh-hans.ts
  var zhHans = {
    rtl: false,
    labels: {
      moisture: "土壤湿度",
      temperature: "温度",
      illuminance: "光照",
      conductivity: "养分（EC）",
      battery: "电池"
    },
    status: { ok: "正常", low: "偏低", high: "偏高", noReading: "无读数", noData: "无数据" },
    showHistory: "查看历史",
    ideal: "适宜",
    atLeast: "至少",
    upTo: "最高",
    noSpeciesData: "无品种数据",
    pickSpecies: "请在卡片编辑器中选择植物品种以进行比较。",
    noReadings: "暂无可比较的读数。",
    allGood: "一切正常。环境适合这个品种。",
    partial: "已检查 {checked}/{total} 项，一切正常。其余项目没有品种数据或读数。",
    issues: { other: "有 {n} 项需要注意。" },
    sensorBattery: "传感器电池",
    source: "来源",
    noSpecies: "未选择品种",
    defaultName: "植物",
    loadingSpecies: "正在从 Open Plantbook 加载品种数据...",
    noIntegration: "请安装 Open Plantbook 集成以获取品种范围。",
    lookupFailed: "无法从 Open Plantbook 加载此品种。",
    noResults: "Open Plantbook 中没有匹配的品种。",
    lightAverage: "白天平均光照",
    lightNoStats: "光照按日、周、月平均值判断。此传感器暂时没有长期统计数据。",
    advice: {
      moisture: {
        low: { title: "给植物浇水", detail: "土壤比该品种喜欢的更干。" },
        high: { title: "让土壤变干", detail: "暂停浇水并检查排水。" }
      },
      temperature: {
        low: { title: "移到更暖和的地方", detail: "远离穿堂风和冷窗。" },
        high: { title: "远离热源", detail: "避开暖气片和正午直射阳光。" }
      },
      illuminance: {
        low: { title: "增加光照", detail: "移近窗边或加装植物补光灯。" },
        high: { title: "避免阳光直射", detail: "远离窗户或拉上窗帘。" }
      },
      conductivity: {
        low: { title: "少量施肥", detail: "土壤养分水平偏低。" },
        high: { title: "用清水冲洗土壤", detail: "暂停施肥，直到水平下降。" }
      }
    },
    editor: {
      name: "植物名称",
      species: "品种",
      image: "照片（选择或上传图片）",
      moisture: "土壤湿度传感器",
      temperature: "温度传感器",
      illuminance: "光照传感器",
      conductivity: "养分（电导率）传感器",
      battery: "传感器电池",
      search: "搜索 Open Plantbook"
    }
  };

  // src/locales/zh-hant.ts
  var zhHant = {
    rtl: false,
    labels: {
      moisture: "土壤濕度",
      temperature: "溫度",
      illuminance: "光照",
      conductivity: "養分（EC）",
      battery: "電池"
    },
    status: { ok: "正常", low: "偏低", high: "偏高", noReading: "無讀數", noData: "無資料" },
    showHistory: "檢視歷史",
    ideal: "適宜",
    atLeast: "至少",
    upTo: "最高",
    noSpeciesData: "無品種資料",
    pickSpecies: "請在卡片編輯器中選擇植物品種以進行比較。",
    noReadings: "尚無可比較的讀數。",
    allGood: "一切正常。環境適合這個品種。",
    partial: "已檢查 {checked}/{total} 項，一切正常。其餘項目沒有品種資料或讀數。",
    issues: { other: "有 {n} 項需要注意。" },
    sensorBattery: "感測器電池",
    source: "來源",
    noSpecies: "未選擇品種",
    defaultName: "植物",
    loadingSpecies: "正在從 Open Plantbook 載入品種資料...",
    noIntegration: "請安裝 Open Plantbook 整合以取得品種範圍。",
    lookupFailed: "無法從 Open Plantbook 載入此品種。",
    noResults: "Open Plantbook 中沒有符合的品種。",
    lightAverage: "白天平均光照",
    lightNoStats: "光照依日、週、月平均值判斷。此感測器目前沒有長期統計資料。",
    advice: {
      moisture: {
        low: { title: "幫植物澆水", detail: "土壤比該品種喜歡的更乾。" },
        high: { title: "讓土壤變乾", detail: "暫停澆水並檢查排水。" }
      },
      temperature: {
        low: { title: "移到更溫暖的地方", detail: "遠離穿堂風與冷窗。" },
        high: { title: "遠離熱源", detail: "避開暖氣與正午直射陽光。" }
      },
      illuminance: {
        low: { title: "增加光照", detail: "移近窗邊或加裝植物補光燈。" },
        high: { title: "避免陽光直射", detail: "遠離窗戶或拉上窗簾。" }
      },
      conductivity: {
        low: { title: "少量施肥", detail: "土壤養分偏低。" },
        high: { title: "用清水沖洗土壤", detail: "暫停施肥，直到數值下降。" }
      }
    },
    editor: {
      name: "植物名稱",
      species: "品種",
      image: "照片（選擇或上傳圖片）",
      moisture: "土壤濕度感測器",
      temperature: "溫度感測器",
      illuminance: "光照感測器",
      conductivity: "養分（導電度）感測器",
      battery: "感測器電池",
      search: "搜尋 Open Plantbook"
    }
  };

  // src/i18n.ts
  var STRINGS = {
    en,
    "zh-Hans": zhHans,
    "zh-Hant": zhHant,
    hi,
    es,
    fr,
    ar,
    bn,
    pt,
    ru,
    ja,
    de,
    pl,
    it,
    ko,
    tr,
    id,
    nl,
    uk,
    vi
  };
  function resolveLanguage(tag) {
    const lower = (tag ?? "en").toLowerCase().replace("_", "-");
    if (lower === "zh" || lower.startsWith("zh-")) {
      return /(^|-)(hant|tw|hk|mo)(-|$)/.test(lower) ? "zh-Hant" : "zh-Hans";
    }
    const base = lower.split("-")[0] ?? "en";
    return Object.hasOwn(STRINGS, base) ? base : "en";
  }
  function numerals(language, value) {
    return new Intl.NumberFormat(language).format(value);
  }
  function formatIssues(language, count) {
    const forms = STRINGS[language].issues;
    const category = new Intl.PluralRules(language).select(count);
    return (forms[category] ?? forms.other).replace("{n}", numerals(language, count));
  }
  function formatPartial(language, checked, total) {
    return STRINGS[language].partial.replace("{checked}", numerals(language, checked)).replace("{total}", numerals(language, total));
  }

  // src/plantbook.ts
  var FIELDS = {
    moisture: { min: "min_soil_moist", max: "max_soil_moist", unit: "%" },
    temperature: { min: "min_temp", max: "max_temp", unit: "°C" },
    illuminance: { min: "min_light_lux", max: "max_light_lux", unit: "lx" },
    conductivity: { min: "min_soil_ec", max: "max_soil_ec", unit: "µS/cm" }
  };
  var PARAMS = Object.keys(FIELDS);
  var LEGACY_SPECIES = {
    pothos: "epipremnum aureum",
    christmas_cactus: "schlumbergera bridgesii",
    flaming_katy: "kalanchoe blossfeldiana"
  };
  function normalizePid(raw) {
    if (typeof raw !== "string") {
      return "";
    }
    const pid = raw.trim().replace(/\s+/g, " ").toLowerCase();
    return Object.hasOwn(LEGACY_SPECIES, pid) ? LEGACY_SPECIES[pid] ?? "" : pid;
  }
  function entityIdFor(pid) {
    return `openplantbook.${pid.replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "")}`;
  }
  function toNumber(value) {
    if (typeof value === "number") {
      return Number.isFinite(value) ? value : void 0;
    }
    if (typeof value === "string" && value.trim() !== "") {
      const parsed = Number(value);
      return Number.isFinite(parsed) ? parsed : void 0;
    }
    return void 0;
  }
  function speciesFromData(data, pid) {
    if (typeof data !== "object" || data === null) {
      return null;
    }
    const record = data;
    const ranges = {};
    for (const param of PARAMS) {
      const field = FIELDS[param];
      const min = toNumber(record[field.min]);
      const max = toNumber(record[field.max]);
      if (min === void 0 && max === void 0) {
        continue;
      }
      if (min !== void 0 && max !== void 0 && min > max) {
        continue;
      }
      ranges[param] = {
        ...min === void 0 ? {} : { min },
        ...max === void 0 ? {} : { max },
        unit: field.unit
      };
    }
    if (Object.keys(ranges).length === 0) {
      return null;
    }
    const display = typeof record.display_pid === "string" && record.display_pid.trim() ? record.display_pid.trim() : pid;
    return { name: display, source: `Open Plantbook (${pid})`, ranges };
  }
  function describeFailure(error) {
    const record = typeof error === "object" && error !== null ? error : {};
    const message = typeof record.message === "string" ? record.message : typeof error === "string" ? error : "";
    const missing = record.code === "not_found" || /service .*not found|not found.*service/i.test(message);
    return { kind: missing ? "integration" : "other", message: message.slice(0, 160) };
  }
  function searchOptions(response) {
    if (typeof response !== "object" || response === null) {
      return [];
    }
    return Object.entries(response).filter(([, name]) => typeof name === "string").map(([pid, name]) => ({ value: pid, label: String(name) }));
  }

  // data/species.json
  var species_default = {
    _note: "Ranges come from Open Plantbook (https://open.plantbook.io/); the source field names the record used. A parameter with no range is left out on purpose. Every entry needs a source. Values read from the Open Plantbook API on 2026-12-14. Temperature was cross-checked against independent extension and botanical sources (docs/source-check/): a bound is replaced only when at least 3 institutions agree within 6 C and their median differs from Open Plantbook by more than 3 C. Entries where that happened list their sources in temperature_sources.",
    pothos: {
      name: "Pothos (Epipremnum aureum)",
      pid: "epipremnum aureum",
      source: "Open Plantbook (epipremnum aureum)",
      moisture: {
        min: 15,
        max: 60,
        unit: "%"
      },
      temperature: {
        min: 10,
        max: 32,
        unit: "°C"
      },
      illuminance: {
        min: 500,
        max: 12e3,
        unit: "lx"
      },
      conductivity: {
        min: 350,
        max: 2e3,
        unit: "µS/cm"
      }
    },
    christmas_cactus: {
      name: "Christmas cactus (Schlumbergera bridgesii)",
      pid: "schlumbergera bridgesii",
      source: "Open Plantbook (schlumbergera bridgesii)",
      moisture: {
        min: 20,
        max: 60,
        unit: "%"
      },
      temperature: {
        min: 10,
        max: 32,
        unit: "°C"
      },
      illuminance: {
        min: 1200,
        max: 3e4,
        unit: "lx"
      },
      conductivity: {
        min: 200,
        max: 2e3,
        unit: "µS/cm"
      }
    },
    flaming_katy: {
      name: "Flaming Katy (Kalanchoe blossfeldiana)",
      pid: "kalanchoe blossfeldiana",
      source: "Open Plantbook (kalanchoe blossfeldiana)",
      moisture: {
        min: 7,
        max: 60,
        unit: "%"
      },
      temperature: {
        min: 10,
        max: 32,
        unit: "°C"
      },
      illuminance: {
        min: 3e3,
        max: 6e4,
        unit: "lx"
      },
      conductivity: {
        min: 350,
        max: 2e3,
        unit: "µS/cm"
      }
    },
    monstera: {
      name: "Monstera (Monstera deliciosa)",
      pid: "monstera deliciosa",
      source: "Open Plantbook (monstera deliciosa)",
      moisture: {
        min: 15,
        max: 60,
        unit: "%"
      },
      temperature: {
        min: 12,
        max: 32,
        unit: "°C"
      },
      illuminance: {
        min: 800,
        max: 15e3,
        unit: "lx"
      },
      conductivity: {
        min: 350,
        max: 2e3,
        unit: "µS/cm"
      }
    },
    snake_plant: {
      name: "Snake plant (Sansevieria trifasciata)",
      pid: "sansevieria trifasciata",
      source: "Open Plantbook (sansevieria trifasciata)",
      moisture: {
        min: 7,
        max: 50,
        unit: "%"
      },
      temperature: {
        min: 10,
        max: 32,
        unit: "°C"
      },
      illuminance: {
        min: 1500,
        max: 6e4,
        unit: "lx"
      },
      conductivity: {
        min: 300,
        max: 1e3,
        unit: "µS/cm"
      }
    },
    zz_plant: {
      name: "ZZ plant (Zamioculcas zamiifolia)",
      pid: "zamioculcas zamiifolia",
      source: "Open Plantbook (zamioculcas zamiifolia)",
      moisture: {
        min: 15,
        max: 60,
        unit: "%"
      },
      temperature: {
        min: 10,
        max: 32,
        unit: "°C"
      },
      illuminance: {
        min: 600,
        max: 2e4,
        unit: "lx"
      },
      conductivity: {
        min: 350,
        max: 2e3,
        unit: "µS/cm"
      }
    },
    aloe_vera: {
      name: "Aloe vera (Aloe vera)",
      pid: "aloe vera",
      source: "Open Plantbook (aloe vera)",
      moisture: {
        min: 7,
        max: 50,
        unit: "%"
      },
      temperature: {
        min: 8,
        max: 35,
        unit: "°C"
      },
      illuminance: {
        min: 3e3,
        max: 7e4,
        unit: "lx"
      },
      conductivity: {
        min: 300,
        max: 1e3,
        unit: "µS/cm"
      }
    },
    hoya_carnosa: {
      name: "Wax plant (Hoya carnosa)",
      pid: "hoya carnosa",
      source: "Open Plantbook (hoya carnosa); temperature max: independent extension sources",
      moisture: {
        min: 15,
        max: 60,
        unit: "%"
      },
      temperature: {
        min: 10,
        max: 24,
        unit: "°C"
      },
      illuminance: {
        min: 2e3,
        max: 25e3,
        unit: "lx"
      },
      conductivity: {
        min: 350,
        max: 2e3,
        unit: "µS/cm"
      },
      temperature_sources: [
        {
          institution: "iastate.edu",
          bound: "max",
          value_c: 26.7,
          name: "Iowa State University Extension - All About Hoyas",
          url: "https://yardandgarden.extension.iastate.edu/how-to/all-about-hoyas",
          licence: "(c) Iowa State University of Science and Technology; all rights reserved, used for facts only"
        },
        {
          institution: "colostate.edu",
          bound: "max",
          value_c: 23.9,
          name: "Colorado State University Extension PlantTalk 1344 - Tri-color Wax Plant (Hoya carnosa)",
          url: "https://planttalk.colostate.edu/topics/houseplants/1344-tri-color-wax-plant-hoya-carnosa/",
          licence: "(c) Colorado State University Extension; all rights reserved, used for facts only"
        },
        {
          institution: "UGA/UT",
          bound: "max",
          value_c: 23.9,
          name: "University of Georgia Extension Bulletin 1318 - Growing Indoor Plants with Success (Table 3, adapted from McConnell 1978)",
          url: "https://fieldreport.caes.uga.edu/publications/B1318/growing-indoor-plants-with-success/",
          licence: "(c) University of Georgia; all rights reserved, used for facts only"
        }
      ]
    },
    spider_plant: {
      name: "Spider plant (Chlorophytum comosum)",
      pid: "chlorophytum comosum",
      source: "Open Plantbook (chlorophytum comosum)",
      moisture: {
        min: 15,
        max: 60,
        unit: "%"
      },
      temperature: {
        min: 10,
        max: 32,
        unit: "°C"
      },
      illuminance: {
        min: 500,
        max: 3e4,
        unit: "lx"
      },
      conductivity: {
        min: 200,
        max: 1300,
        unit: "µS/cm"
      }
    },
    moth_orchid: {
      name: "Moth orchid (Phalaenopsis)",
      pid: "phalaenopsis",
      source: "Open Plantbook (phalaenopsis)",
      moisture: {
        min: 15,
        max: 65,
        unit: "%"
      },
      temperature: {
        min: 15,
        max: 32,
        unit: "°C"
      },
      illuminance: {
        min: 2e3,
        max: 3e4,
        unit: "lx"
      },
      conductivity: {
        min: 350,
        max: 2e3,
        unit: "µS/cm"
      }
    },
    jade_plant: {
      name: "Jade plant (Crassula ovata)",
      pid: "crassula ovata",
      source: "Open Plantbook (crassula ovata)",
      moisture: {
        min: 7,
        max: 50,
        unit: "%"
      },
      temperature: {
        min: 8,
        max: 35,
        unit: "°C"
      },
      illuminance: {
        min: 3e3,
        max: 13e4,
        unit: "lx"
      },
      conductivity: {
        min: 50,
        max: 1e3,
        unit: "µS/cm"
      }
    },
    corn_plant: {
      name: "Corn plant (Dracaena fragrans)",
      pid: "dracaena fragrans",
      source: "Open Plantbook (dracaena fragrans)",
      moisture: {
        min: 15,
        max: 60,
        unit: "%"
      },
      temperature: {
        min: 10,
        max: 35,
        unit: "°C"
      },
      illuminance: {
        min: 2e3,
        max: 5e4,
        unit: "lx"
      },
      conductivity: {
        min: 200,
        max: 1500,
        unit: "µS/cm"
      }
    },
    chinese_money_plant: {
      name: "Chinese money plant (Pilea peperomioides)",
      pid: "pilea peperomioides",
      source: "Open Plantbook (pilea peperomioides)",
      moisture: {
        min: 15,
        max: 65,
        unit: "%"
      },
      temperature: {
        min: 10,
        max: 32,
        unit: "°C"
      },
      illuminance: {
        min: 600,
        max: 8e3,
        unit: "lx"
      },
      conductivity: {
        min: 350,
        max: 2e3,
        unit: "µS/cm"
      }
    },
    money_tree: {
      name: "Money tree (Pachira macrocarpa)",
      pid: "pachira macrocarpa",
      source: "Open Plantbook (pachira macrocarpa)",
      moisture: {
        min: 15,
        max: 60,
        unit: "%"
      },
      temperature: {
        min: 10,
        max: 32,
        unit: "°C"
      },
      illuminance: {
        min: 1200,
        max: 4e4,
        unit: "lx"
      },
      conductivity: {
        min: 350,
        max: 2e3,
        unit: "µS/cm"
      }
    },
    heartleaf_philodendron: {
      name: "Heartleaf philodendron (Philodendron hederaceum)",
      pid: "philodendron hederaceum",
      source: "Open Plantbook (philodendron hederaceum); temperature min: independent extension sources",
      moisture: {
        min: 15,
        max: 60,
        unit: "%"
      },
      temperature: {
        min: 16,
        max: 32,
        unit: "°C"
      },
      illuminance: {
        min: 1e3,
        max: 15e3,
        unit: "lx"
      },
      conductivity: {
        min: 350,
        max: 2e3,
        unit: "µS/cm"
      },
      temperature_sources: [
        {
          institution: "UF/IFAS",
          bound: "min",
          value_c: 14.2,
          name: "UF/IFAS EDIS ENH893 (EP150), McConnell, Chen, Henny, Everitt - Cultural Guidelines for Commercial Production of Interiorscape Philodendron (genus-level; lists P. scandens oxycardium)",
          url: "https://ask.ifas.ufl.edu/publication/EP150/pdf",
          licence: "CC BY-NC-ND 4.0 per https://ask.ifas.ufl.edu/copyright (images excluded); facts only, no text reused"
        },
        {
          institution: "UGA/UT",
          bound: "min",
          value_c: 12.8,
          name: "University of Tennessee Extension W 1128-A, Selecting Indoor Plants for the Home or Office (Table 2, Philodendron scandens)",
          url: "https://uthort.tennessee.edu/wp-content/uploads/sites/228/2023/11/W1128A.pdf",
          licence: "terms unclear (no copyright statement in document); facts only"
        },
        {
          institution: "clemson.edu",
          bound: "min",
          value_c: 18.3,
          name: "Clemson Cooperative Extension HGIC - Philodendron factsheet",
          url: "https://hgic.clemson.edu/factsheet/philodendron/",
          licence: "(c) Clemson University; all rights reserved, used for facts only (no separate terms page found)"
        },
        {
          institution: "iastate.edu",
          bound: "min",
          value_c: 18.3,
          name: "Iowa State University Extension, Yard and Garden - Growing Philodendrons at Home",
          url: "https://yardandgarden.extension.iastate.edu/how-to/growing-philodendrons-home",
          licence: "(c) Iowa State University of Science and Technology; all rights reserved, used for facts only"
        }
      ]
    },
    rubber_plant: {
      name: "Rubber plant (Ficus elastica)",
      pid: "ficus elastica",
      source: "Open Plantbook (ficus elastica)",
      moisture: {
        min: 15,
        max: 60,
        unit: "%"
      },
      temperature: {
        min: 10,
        max: 35,
        unit: "°C"
      },
      illuminance: {
        min: 1e3,
        max: 3e4,
        unit: "lx"
      },
      conductivity: {
        min: 350,
        max: 2e3,
        unit: "µS/cm"
      }
    },
    weeping_fig: {
      name: "Weeping fig (Ficus benjamina)",
      pid: "ficus benjamina",
      source: "Open Plantbook (ficus benjamina)",
      moisture: {
        min: 20,
        max: 60,
        unit: "%"
      },
      temperature: {
        min: 8,
        max: 32,
        unit: "°C"
      },
      illuminance: {
        min: 2500,
        max: 35e3,
        unit: "lx"
      },
      conductivity: {
        min: 350,
        max: 2e3,
        unit: "µS/cm"
      }
    },
    fiddle_leaf_fig: {
      name: "Fiddle-leaf fig (Ficus lyrata)",
      pid: "ficus lyrata",
      source: "Open Plantbook (ficus lyrata)",
      moisture: {
        min: 15,
        max: 60,
        unit: "%"
      },
      temperature: {
        min: 12,
        max: 32,
        unit: "°C"
      },
      illuminance: {
        min: 1500,
        max: 45e3,
        unit: "lx"
      },
      conductivity: {
        min: 350,
        max: 2e3,
        unit: "µS/cm"
      }
    },
    dragon_tree: {
      name: "Dragon tree (Dracaena marginata)",
      pid: "dracaena marginata",
      source: "Open Plantbook (dracaena marginata)",
      moisture: {
        min: 15,
        max: 60,
        unit: "%"
      },
      temperature: {
        min: 10,
        max: 32,
        unit: "°C"
      },
      illuminance: {
        min: 1500,
        max: 6e3,
        unit: "lx"
      },
      conductivity: {
        min: 350,
        max: 2e3,
        unit: "µS/cm"
      }
    },
    boston_fern: {
      name: "Boston fern (Nephrolepis exaltata 'Bostoniensis')",
      pid: "nephrolepis exaltata 'bostoniensis'",
      source: "Open Plantbook (nephrolepis exaltata 'bostoniensis')",
      moisture: {
        min: 15,
        max: 60,
        unit: "%"
      },
      temperature: {
        min: 10,
        max: 32,
        unit: "°C"
      },
      illuminance: {
        min: 300,
        max: 4e3,
        unit: "lx"
      },
      conductivity: {
        min: 350,
        max: 1500,
        unit: "µS/cm"
      }
    },
    yucca: {
      name: "Yucca (Yucca elephantipes)",
      pid: "yucca elephantipes",
      source: "Open Plantbook (yucca elephantipes)",
      moisture: {
        min: 15,
        max: 60,
        unit: "%"
      },
      temperature: {
        min: 8,
        max: 32,
        unit: "°C"
      },
      illuminance: {
        min: 1500,
        max: 2e4,
        unit: "lx"
      },
      conductivity: {
        min: 350,
        max: 2e3,
        unit: "µS/cm"
      }
    },
    umbrella_plant: {
      name: "Dwarf umbrella tree (Schefflera arboricola)",
      pid: "schefflera arboricola",
      source: "Open Plantbook (schefflera arboricola)",
      moisture: {
        min: 15,
        max: 60,
        unit: "%"
      },
      temperature: {
        min: 10,
        max: 32,
        unit: "°C"
      },
      illuminance: {
        min: 3700,
        max: 2e4,
        unit: "lx"
      },
      conductivity: {
        min: 350,
        max: 2e3,
        unit: "µS/cm"
      }
    },
    peace_lily: {
      name: "Peace lily (Spathiphyllum 'Green Giant')",
      pid: "spathiphyllum 'green giant'",
      source: "Open Plantbook (spathiphyllum 'green giant')",
      moisture: {
        min: 15,
        max: 65,
        unit: "%"
      },
      temperature: {
        min: 15,
        max: 32,
        unit: "°C"
      },
      illuminance: {
        min: 1e3,
        max: 22500,
        unit: "lx"
      },
      conductivity: {
        min: 350,
        max: 2e3,
        unit: "µS/cm"
      }
    }
  };

  // src/species.ts
  var PARAMS2 = ["moisture", "temperature", "illuminance", "conductivity"];
  var BUNDLED = Object.fromEntries(
    Object.entries(species_default).filter(
      (pair) => !pair[0].startsWith("_") && typeof pair[1] === "object"
    )
  );
  var BY_PID = new Map(
    Object.entries(BUNDLED).flatMap(([key, entry]) => entry.pid ? [[entry.pid.toLowerCase(), key]] : [])
  );
  function clean(raw) {
    return typeof raw === "string" ? raw.trim().replace(/\s+/g, " ").toLowerCase() : "";
  }
  function bundledSpecies(raw) {
    const text = clean(raw);
    if (!text) {
      return null;
    }
    const key = Object.hasOwn(BUNDLED, text) ? text : BY_PID.get(text) ?? text.replace(/[\s-]+/g, "_");
    const entry = Object.hasOwn(BUNDLED, key) ? BUNDLED[key] : void 0;
    if (!entry) {
      return null;
    }
    const ranges = {};
    for (const param of PARAMS2) {
      const range = entry[param];
      if (range) {
        ranges[param] = { ...range };
      }
    }
    return { name: entry.name, source: entry.source, ranges };
  }
  function bundledOptions() {
    return Object.entries(BUNDLED).map(([value, entry]) => ({ value, label: entry.name })).sort((a, b) => a.label.localeCompare(b.label));
  }

  // src/ha-plant-care-card.ts
  var CARD_TAG = "ha-plant-care-card";
  var EDITOR_TAG = "ha-plant-care-card-editor";
  var CARD_VERSION = "0.8.0";
  var LOOKUP_RETRY_MS = 5 * 60 * 1e3;
  var SEARCH_DEBOUNCE_MS = 500;
  var SEARCH_MIN_LENGTH = 2;
  var LIGHT_STATS_REFRESH_MS = 30 * 60 * 1e3;
  var LIGHT_STATS_RETRY_MS = 5 * 60 * 1e3;
  var LIGHT_STATS_WINDOW_DAYS = 30;
  var DAY_MS = 24 * 60 * 60 * 1e3;
  var DAYLIGHT_MIN_LX = 10;
  var LIGHT_VERDICT_PERIOD = "week";
  var PARAMS3 = ["moisture", "temperature", "illuminance", "conductivity"];
  var SENSOR_KEYS = [...PARAMS3, "battery"];
  var UNAVAILABLE_STATES = ["unavailable", "unknown", "none", ""];
  var STATUS_OK = "ok";
  var STATUS_LOW = "low";
  var STATUS_HIGH = "high";
  var STATUS_UNKNOWN = "unknown";
  var MEDIA_URL_LIFETIME_SECONDS = 3600;
  var MEDIA_URL_REFRESH_MS = 50 * 60 * 1e3;
  var MEDIA_URL_RETRY_MS = 60 * 1e3;
  var BAR_ZONE_START_PERCENT = 25;
  var BAR_ZONE_WIDTH_PERCENT = 50;
  var SVG_OPEN = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">';
  var SVG_ACTION_OPEN = SVG_OPEN.replace('width="18" height="18"', 'width="26" height="26"');
  var DROP_PATH = '<path d="M12 3C12 3 5.5 10.5 5.5 15a6.5 6.5 0 0 0 13 0C18.5 10.5 12 3 12 3z"/>';
  var SUN_PATH = '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>';
  var LEAF_PATH = '<path d="M20 4C10 4 4 9 4 16c0 1.5.4 2.9 1 4 1.1.6 2.5 1 4 1 7 0 11-6 11-17z"/><path d="M4 20c2-5 5-8 9-10"/>';
  var ICONS = {
    moisture: `${SVG_OPEN}${DROP_PATH}</svg>`,
    temperature: `${SVG_OPEN}<path d="M14 14.8V5a2 2 0 0 0-4 0v9.8a4 4 0 1 0 4 0z"/></svg>`,
    illuminance: `${SVG_OPEN}${SUN_PATH}</svg>`,
    conductivity: `${SVG_OPEN}${LEAF_PATH}</svg>`,
    battery: `${SVG_OPEN}<rect x="2" y="7" width="17" height="10" rx="2"/><path d="M22 11v2"/></svg>`,
    ok: `${SVG_OPEN}<path d="M5 12.5l4.5 4.5L19 7.5"/></svg>`,
    low: `${SVG_OPEN}<path d="M12 5v14M6 13l6 6 6-6"/></svg>`,
    high: `${SVG_OPEN}<path d="M12 19V5M6 11l6-6 6 6"/></svg>`,
    warn: `${SVG_OPEN}<path d="M12 3l10 18H2z"/><path d="M12 10v5M12 18h.01"/></svg>`,
    pin: `${SVG_OPEN}<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>`,
    history: `${SVG_OPEN}<path d="M3 3v18h18"/><path d="M7 15l4-5 3 3 5-7"/></svg>`,
    unknown: `${SVG_OPEN}<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.4-1 1-1 1.7M12 17h.01"/></svg>`
  };
  var ACTION_ICONS = {
    waterAdd: `${SVG_ACTION_OPEN}${DROP_PATH}<path d="M12 12v6M9 15h6"/></svg>`,
    waterStop: `${SVG_ACTION_OPEN}${DROP_PATH}<path d="M4 4l16 16"/></svg>`,
    warm: `${SVG_ACTION_OPEN}<path d="M12 22c4 0 7-3 7-7 0-3-2-5-3.5-7C14.5 10 14 11 13 11c0-3-1-6-4-9 0 4-4 6-4 12 0 4 3 8 7 8z"/></svg>`,
    cool: `${SVG_ACTION_OPEN}<path d="M12 2v20M4.2 7l15.6 10M4.2 17L19.8 7M9 3.5l3 2.5 3-2.5M9 20.5l3-2.5 3 2.5"/></svg>`,
    sunAdd: `${SVG_ACTION_OPEN}${SUN_PATH}</svg>`,
    shade: `${SVG_ACTION_OPEN}<path d="M7 18a4.5 4.5 0 1 1 1-8.9A6 6 0 0 1 19.5 11 3.5 3.5 0 0 1 18 18z"/></svg>`,
    feed: `${SVG_ACTION_OPEN}${LEAF_PATH}</svg>`,
    flush: `${SVG_ACTION_OPEN}${DROP_PATH}<path d="M12 11v6M9.5 14.5L12 17l2.5-2.5"/></svg>`
  };
  var ADVICE_ICONS = {
    moisture: { low: "waterAdd", high: "waterStop" },
    temperature: { low: "warm", high: "cool" },
    illuminance: { low: "sunAdd", high: "shade" },
    conductivity: { low: "feed", high: "flush" }
  };
  function escapeHtml(text) {
    return String(text ?? "").replace(
      /[&<>"']/g,
      (char) => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
      })[char] ?? char
    );
  }
  function isUnavailable(rawState) {
    return UNAVAILABLE_STATES.includes(String(rawState).toLowerCase());
  }
  function evaluate(rawState, range) {
    if (isUnavailable(rawState) || !range) {
      return STATUS_UNKNOWN;
    }
    const value = Number.parseFloat(rawState);
    if (Number.isNaN(value)) {
      return STATUS_UNKNOWN;
    }
    if (typeof range.min === "number" && value < range.min) {
      return STATUS_LOW;
    }
    if (typeof range.max === "number" && value > range.max) {
      return STATUS_HIGH;
    }
    return STATUS_OK;
  }
  function formatNumber(value, language, fractionDigits = 0) {
    return new Intl.NumberFormat(language, {
      minimumFractionDigits: fractionDigits,
      maximumFractionDigits: fractionDigits
    }).format(value);
  }
  function formatReading(rawState, language) {
    const value = Number(rawState);
    if (rawState.trim() === "" || !Number.isFinite(value)) {
      return rawState;
    }
    const decimals = rawState.split(".")[1]?.length ?? 0;
    return formatNumber(value, language, Math.min(decimals, 3));
  }
  function formatRange(range, t, language) {
    const unit = range.unit ?? "";
    const hasMin = typeof range.min === "number";
    const hasMax = typeof range.max === "number";
    const min = hasMin ? formatNumber(range.min, language) : "";
    const max = hasMax ? formatNumber(range.max, language) : "";
    if (hasMin && hasMax) {
      return `${min}–${max} ${unit}`;
    }
    return hasMin ? `${t.atLeast} ${min} ${unit}` : `${t.upTo} ${max} ${unit}`;
  }
  function isBounded(range) {
    return range !== void 0 && typeof range.min === "number" && typeof range.max === "number" && range.max !== range.min;
  }
  function markerPercent(rawState, range, logScale = false) {
    const value = Number.parseFloat(rawState);
    if (Number.isNaN(value) || !isBounded(range)) {
      return 50;
    }
    let relative;
    if (logScale && range.min > 0) {
      relative = value > 0 ? (Math.log10(value) - Math.log10(range.min)) / (Math.log10(range.max) - Math.log10(range.min)) : -1e9;
    } else {
      relative = (value - range.min) / (range.max - range.min);
    }
    return Math.max(0, Math.min(100, BAR_ZONE_START_PERCENT + relative * BAR_ZONE_WIDTH_PERCENT));
  }
  function statusLabel(row, t) {
    if (row.status !== STATUS_UNKNOWN) {
      return t.status[row.status];
    }
    return isUnavailable(row.value) || Number.isNaN(Number.parseFloat(row.value)) ? t.status.noReading : t.status.noData;
  }
  function pointTime(point) {
    const start = point.start;
    return typeof start === "string" ? Date.parse(start) : start ?? Number.NaN;
  }
  function lightAverages(points, now) {
    const average = (days) => {
      const since = now - days * DAY_MS;
      const lit = points.filter((point) => {
        const time = pointTime(point);
        return Number.isFinite(time) && time >= since && typeof point.mean === "number" && point.mean >= DAYLIGHT_MIN_LX;
      });
      if (lit.length === 0) {
        return void 0;
      }
      return lit.reduce((sum, point) => sum + point.mean, 0) / lit.length;
    };
    return { day: average(1), week: average(7), month: average(30) };
  }
  function periodLabel(unit, language) {
    return new Intl.NumberFormat(language, { style: "unit", unit, unitDisplay: "long" }).format(1);
  }
  var STYLE = `
  :host { display:block; }
  .card {
    --bg: var(--ha-card-background, var(--card-background-color, #fff));
    --fg: var(--primary-text-color, #212121);
    --muted: var(--secondary-text-color, #5f5f5f);
    --ok: #2e7d32;
    --alert: #e65100;
    --ok-text: #1b5e20;
    --alert-text: #8d3b0f;
    --ok-bg: #e3f3e5;
    --alert-bg: #fdecc8;
    --info-bg: #eceff1;
    --zone: #a5d6a7;
    --hover: rgba(127,127,127,.12);
    --press: rgba(127,127,127,.22);
  }
  /* Where color-mix exists, tints and text colors are derived from the theme's own colors,
     so contrast holds in light and dark themes alike. */
  @supports (color: color-mix(in srgb, red, blue)) {
    .card {
      --ok-text: color-mix(in srgb, var(--ok) 55%, var(--fg));
      --alert-text: color-mix(in srgb, var(--alert) 55%, var(--fg));
      --ok-bg: color-mix(in srgb, var(--ok) 14%, var(--bg));
      --alert-bg: color-mix(in srgb, var(--alert) 14%, var(--bg));
      --info-bg: color-mix(in srgb, var(--fg) 8%, var(--bg));
      --zone: color-mix(in srgb, var(--ok) 75%, var(--bg));
      --hover: color-mix(in srgb, var(--fg) 7%, transparent);
      --press: color-mix(in srgb, var(--fg) 14%, transparent);
    }
  }
  .card { min-width:0; background: var(--bg); border-radius: var(--ha-card-border-radius, 14px);
    box-shadow: var(--ha-card-box-shadow, 0 1px 4px rgba(0,0,0,.18)); overflow:hidden;
    font-family: var(--paper-font-body1_-_font-family, Roboto, system-ui, sans-serif); color: var(--fg); }
  .top { display:flex; gap:14px; padding:16px; align-items:center; }
  .top > div { min-width:0; }
  .top img, .ph { flex:none; width:72px; height:72px; border-radius:12px; object-fit:cover; background: var(--ok-bg);
    display:flex; align-items:center; justify-content:center; font-size:36px; }
  .titleline { display:flex; flex-wrap:wrap; align-items:center; gap:4px 10px; }
  .name { font-size:18px; font-weight:600; overflow-wrap:anywhere; }
  .area { display:inline-flex; align-items:center; gap:4px; font-size:12px; padding:2px 8px; border-radius:10px;
    background: var(--secondary-background-color, #eee); color: var(--muted); }
  .area svg { width:14px; height:14px; }
  .species { color: var(--muted); font-size:13px; overflow-wrap:anywhere; }
  .summary { display:flex; align-items:center; gap:8px; margin:0 16px 8px; padding:8px 12px; border-radius:8px; font-size:13px; color: var(--fg); }
  .summary svg { flex:none; }
  .summary.ok { background: var(--ok-bg); color: var(--ok-text); }
  .summary.warn { background: var(--alert-bg); color: var(--alert-text); }
  .summary.info { background: var(--info-bg); }
  .row { padding:2px 16px 10px; }
  .head { display:flex; justify-content:space-between; align-items:center; gap:8px; min-height:40px; margin:0 -8px; padding:0 8px;
    font-size:14px; cursor:pointer; border-radius:8px; }
  @media (hover: hover) { .head:hover { background: var(--hover); } }
  .head:active { background: var(--press); }
  .head:focus-visible { outline:2px solid var(--primary-color, #03a9f4); outline-offset:-2px; }
  .val { display:inline-flex; align-items:center; gap:8px; flex:none; }
  .hist { display:inline-flex; color: var(--muted); }
  .lbl { display:inline-flex; align-items:center; gap:8px; min-width:0; }
  .ico { display:inline-flex; flex:none; color: var(--ok); }
  .row.low .ico, .row.high .ico { color: var(--alert); }
  .row.unknown .ico { color: var(--muted); }
  .bar { position:relative; height:8px; border-radius:4px; background: var(--divider-color, #e0e0e0); margin:4px 0 4px; }
  .zone { position:absolute; inset-inline-start:${BAR_ZONE_START_PERCENT}%; width:${BAR_ZONE_WIDTH_PERCENT}%; top:0; bottom:0; background: var(--zone); border-radius:4px; }
  .tick { position:absolute; top:50%; width:5px; height:20px; transform:translate(-50%, -50%); border-radius:2px; background: var(--ok-text);
    box-shadow:0 0 0 2px var(--bg); }
  .card[dir=rtl] .tick { transform:translate(50%, -50%); }
  .row.low .tick, .row.high .tick { background: var(--alert); }
  .row.unknown .tick { background: var(--muted); }
  .meta { display:flex; justify-content:space-between; gap:8px; font-size:12px; color: var(--muted); }
  .tag { display:inline-flex; align-items:center; gap:4px; text-transform:uppercase; letter-spacing:.04em; }
  .tag svg { width:14px; height:14px; }
  .row.low .tag, .row.high .tag { color: var(--alert-text); font-weight:600; }
  .advice { display:flex; align-items:center; gap:12px; margin-top:8px; padding:10px 12px; border-radius:10px; background: var(--alert-bg); color: var(--fg); }
  .aico { display:inline-flex; flex:none; width:40px; height:40px; align-items:center; justify-content:center; border-radius:50%; background: var(--alert); color:#fff; }
  .atitle { font-size:15px; font-weight:700; }
  .adetail { font-size:13px; margin-top:1px; color: var(--muted); }
  .avgs { display:flex; flex-wrap:wrap; gap:4px 12px; margin-top:4px; font-size:12px; color: var(--muted); }
  .avg { display:inline-flex; align-items:center; gap:4px; }
  .avg svg { width:14px; height:14px; }
  .avg.ok svg { color: var(--ok); }
  .avg.low, .avg.high { color: var(--alert-text); font-weight:600; }
  .foot { padding:8px 16px 4px; font-size:12px; color: var(--muted); }
  .notice { padding:0 16px 12px; font-size:12px; color: var(--muted); }
`;
  var PlantCareCard = class extends HTMLElement {
    // Both are always set before _render() does anything: it returns early until setConfig and hass have run.
    _config;
    _hass;
    _imageCache;
    _imageResolving = false;
    _failedImage = "";
    _lookup;
    _light;
    _renderKey = "";
    static getConfigElement() {
      return document.createElement(EDITOR_TAG);
    }
    static getStubConfig(hass) {
      const find = (deviceClass) => Object.keys(hass.states).find(
        (id2) => id2.startsWith("sensor.") && hass.states[id2]?.attributes.device_class === deviceClass
      );
      return {
        name: "My plant",
        species: "pothos",
        moisture: find("moisture") ?? "",
        temperature: find("temperature") ?? "",
        illuminance: find("illuminance") ?? ""
      };
    }
    setConfig(config) {
      if (!SENSOR_KEYS.some((key) => config[key])) {
        throw new Error("Select at least one sensor entity");
      }
      this._config = config;
      this._render();
    }
    set hass(hass) {
      this._hass = hass;
      this._render();
    }
    getCardSize() {
      return 6;
    }
    _mediaSourceId() {
      const image = this._config.image;
      if (image && typeof image === "object") {
        return image.media_content_id ?? null;
      }
      return typeof image === "string" && image.startsWith("media-source://") ? image : null;
    }
    _imageSource() {
      const mediaId = this._mediaSourceId();
      if (!mediaId) {
        return typeof this._config.image === "string" ? this._config.image : "";
      }
      const cached = this._imageCache;
      if (cached && cached.id === mediaId && Date.now() < cached.expiresAt) {
        return cached.url;
      }
      if (!this._imageResolving) {
        this._imageResolving = true;
        this._hass.callWS({
          type: "media_source/resolve_media",
          media_content_id: mediaId,
          expires: MEDIA_URL_LIFETIME_SECONDS
        }).then(({ url }) => {
          this._imageCache = { id: mediaId, url, expiresAt: Date.now() + MEDIA_URL_REFRESH_MS };
        }).catch(() => {
          this._imageCache = { id: mediaId, url: "", expiresAt: Date.now() + MEDIA_URL_RETRY_MS };
        }).finally(() => {
          this._imageResolving = false;
          this._render();
        });
      }
      return cached?.id === mediaId ? cached.url : "";
    }
    _ensureShadow() {
      if (this.shadowRoot) {
        return this.shadowRoot;
      }
      const root = this.attachShadow({ mode: "open" });
      const openMoreInfo = (event) => {
        const row = event.target?.closest("[data-entity]");
        if (!row) {
          return;
        }
        event.preventDefault();
        this.dispatchEvent(
          new CustomEvent("hass-more-info", {
            detail: { entityId: row.dataset.entity },
            bubbles: true,
            composed: true
          })
        );
      };
      root.addEventListener("click", openMoreInfo);
      root.addEventListener("keydown", (event) => {
        const { key } = event;
        if (key === "Enter" || key === " ") {
          openMoreInfo(event);
        }
      });
      return root;
    }
    _areaName() {
      const { entities, devices, areas } = this._hass;
      for (const key of SENSOR_KEYS) {
        const entityId = this._config[key];
        const entry = entityId ? entities?.[entityId] : void 0;
        const deviceId = entry?.device_id;
        const areaId = entry?.area_id ?? (deviceId ? devices?.[deviceId]?.area_id : void 0);
        const name = areaId ? areas?.[areaId]?.name : void 0;
        if (name) {
          return name;
        }
      }
      return null;
    }
    _readSensor(key) {
      const entityId = this._config[key];
      const state = entityId ? this._hass.states[entityId] : void 0;
      return {
        value: state ? state.state : "unavailable",
        unit: state?.attributes?.unit_of_measurement ?? ""
      };
    }
    /**
     * The built-in list answers first: it is instant and needs nothing installed. For any other
     * species the Open Plantbook integration in the user's Home Assistant is the optional second
     * source. If it already holds the species, the entity it created is read synchronously. Otherwise
     * it is asked once through the `openplantbook.get` action, which creates that entity for the next
     * render.
     */
    _speciesState() {
      const pid = normalizePid(this._config.species);
      if (!pid) {
        return { status: "none" };
      }
      const bundled = bundledSpecies(this._config.species);
      if (bundled) {
        return { status: "ready", species: bundled };
      }
      const entity = this._hass.states[entityIdFor(pid)];
      const known = entity ? speciesFromData(entity.attributes, pid) : null;
      if (known) {
        return { status: "ready", species: known };
      }
      const lookup = this._lookup;
      if (lookup && lookup.pid === pid) {
        if (lookup.status === "ready") {
          return { status: "ready", species: lookup.species };
        }
        if (lookup.status === "loading") {
          return { status: "loading" };
        }
        if (Date.now() < lookup.retryAt) {
          return { status: "error", kind: lookup.kind, message: lookup.message };
        }
      }
      this._fetchSpecies(pid);
      return { status: "loading" };
    }
    _fetchSpecies(pid) {
      const hass = this._hass;
      this._lookup = { pid, status: "loading" };
      Promise.resolve().then(
        () => hass.callWS({
          type: "call_service",
          domain: "openplantbook",
          service: "get",
          service_data: { species: pid },
          return_response: true
        })
      ).then((result) => {
        const species = speciesFromData(result?.response, pid);
        this._settleLookup(
          pid,
          species ? { pid, status: "ready", species } : { pid, status: "error", kind: "other", message: "", retryAt: Date.now() + LOOKUP_RETRY_MS }
        );
      }).catch((error) => {
        const { kind, message } = describeFailure(error);
        this._settleLookup(pid, { pid, status: "error", kind, message, retryAt: Date.now() + LOOKUP_RETRY_MS });
      });
    }
    _settleLookup(pid, outcome) {
      if (this._lookup?.pid === pid) {
        this._lookup = outcome;
      }
      this._render();
    }
    /**
     * Daylight averages for the light sensor, from long-term statistics. They are fetched once and then
     * refreshed every half hour: statistics are hourly, so asking more often only repeats the answer.
     */
    _lightState() {
      const entityId = this._config.illuminance;
      if (!entityId) {
        return void 0;
      }
      const known = this._light;
      if (known && known.entity === entityId) {
        if (known.status === "loading" || Date.now() < known.refreshAt) {
          return known;
        }
      }
      this._fetchLight(entityId);
      return this._light && this._light.entity === entityId ? this._light : { entity: entityId, status: "loading" };
    }
    _fetchLight(entityId) {
      const hass = this._hass;
      const previous = this._light && this._light.entity === entityId ? this._light : void 0;
      this._light = previous?.status === "ready" ? { ...previous, refreshAt: Date.now() + LIGHT_STATS_RETRY_MS } : { entity: entityId, status: "loading" };
      const now = Date.now();
      Promise.resolve().then(
        () => hass.callWS({
          type: "recorder/statistics_during_period",
          start_time: new Date(now - LIGHT_STATS_WINDOW_DAYS * DAY_MS).toISOString(),
          statistic_ids: [entityId],
          period: "hour",
          types: ["mean"]
        })
      ).then((result) => {
        const points = result?.[entityId];
        if (!Array.isArray(points) || points.length === 0) {
          throw new Error("no statistics");
        }
        this._settleLight(entityId, {
          entity: entityId,
          status: "ready",
          averages: lightAverages(points, Date.now()),
          refreshAt: Date.now() + LIGHT_STATS_REFRESH_MS
        });
      }).catch(() => {
        this._settleLight(entityId, {
          entity: entityId,
          status: "error",
          refreshAt: Date.now() + LIGHT_STATS_RETRY_MS
        });
      });
    }
    _settleLight(entityId, outcome) {
      if (this._config.illuminance === entityId) {
        this._light = outcome;
      }
      this._render();
    }
    _summary(language, state, rows) {
      const t = STRINGS[language];
      const problems = rows.filter((row) => row.status === STATUS_LOW || row.status === STATUS_HIGH);
      if (state.status === "none") {
        return `<div class="summary info">${ICONS.unknown}${t.pickSpecies}</div>`;
      }
      if (state.status === "loading") {
        return `<div class="summary info">${ICONS.unknown}${t.loadingSpecies}</div>`;
      }
      if (state.status === "error") {
        return `<div class="summary info">${ICONS.warn}${state.kind === "integration" ? t.noIntegration : t.lookupFailed}</div>`;
      }
      if (problems.length > 0) {
        return `<div class="summary warn">${ICONS.warn}${formatIssues(language, problems.length)}</div>`;
      }
      const checked = rows.filter((row) => row.status !== STATUS_UNKNOWN).length;
      if (checked === 0) {
        return `<div class="summary info">${ICONS.unknown}${t.noReadings}</div>`;
      }
      if (checked < rows.length) {
        return `<div class="summary info">${ICONS.ok}${formatPartial(language, checked, rows.length)}</div>`;
      }
      return `<div class="summary ok">${ICONS.ok}${t.allGood}</div>`;
    }
    _row(row, t, language, loading) {
      const entityId = this._config[row.param];
      const label = t.labels[row.param];
      const advice = row.status === STATUS_LOW || row.status === STATUS_HIGH ? t.advice[row.param][row.status] : null;
      const adviceHtml = advice ? `<div class="advice"><span class="aico">${ACTION_ICONS[ADVICE_ICONS[row.param][row.status]]}</span><div><div class="atitle">${advice.title}</div><div class="adetail">${advice.detail}</div></div></div>` : "";
      const reading = row.status === STATUS_UNKNOWN && isUnavailable(row.value) ? "–" : `${formatReading(row.value, language)} ${row.unit}`.trim();
      const status = statusLabel(row, t);
      const name = `${label}: ${reading}, ${status}, ${t.showHistory}`;
      const bar = isBounded(row.range) ? `<div class="bar" aria-hidden="true"><div class="zone"></div><div class="tick" style="inset-inline-start:${markerPercent(row.judged ?? row.value, row.range, row.param === "illuminance")}%"></div></div>` : "";
      const missing = loading ? "" : t.noSpeciesData;
      const ideal = row.range ? `${t.ideal} <bdi dir="ltr">${escapeHtml(formatRange(row.range, t, language))}</bdi>` : missing;
      return `
        <div class="row ${row.status}">
          <div class="head" role="button" tabindex="0" data-entity="${escapeHtml(entityId)}" aria-label="${escapeHtml(name)}"><span class="lbl"><span class="ico">${ICONS[row.param]}</span>${label}</span><span class="val"><b><bdi dir="ltr">${escapeHtml(reading)}</bdi></b><span class="hist">${ICONS.history}</span></span></div>
          ${bar}
          <div class="meta"><span>${ideal}</span><span class="tag">${ICONS[row.status]}${status}</span></div>
          ${this._averagesHtml(row, t, language, loading)}
          ${adviceHtml}
        </div>`;
    }
    _averagesHtml(row, t, language, loading) {
      if (row.param !== "illuminance") {
        return "";
      }
      const entityState = this._light;
      if (!row.averages) {
        return entityState?.status === "error" ? `<div class="avgs">${t.lightNoStats}</div>` : "";
      }
      const periods = [
        ["day", row.averages.day],
        ["week", row.averages.week],
        ["month", row.averages.month]
      ];
      const items = periods.map(([period, value]) => {
        const shown = value === void 0 ? "–" : `${formatNumber(Math.round(value), language)} ${escapeHtml(row.unit || row.range?.unit || "lx")}`;
        const status = value === void 0 || loading ? STATUS_UNKNOWN : evaluate(String(value), row.range);
        return `<span class="avg ${status}">${ICONS[status]}${escapeHtml(periodLabel(period, language))} <bdi dir="ltr">${shown}</bdi></span>`;
      });
      return `<div class="avgs" role="group" aria-label="${escapeHtml(t.lightAverage)}">${t.lightAverage}: ${items.join("")}</div>`;
    }
    _render() {
      if (!this._config || !this._hass) {
        return;
      }
      const config = this._config;
      const language = resolveLanguage(this._hass.language);
      const t = STRINGS[language];
      const speciesState = this._speciesState();
      const species = speciesState.status === "ready" ? speciesState.species : void 0;
      const lightState = this._lightState();
      const rows = PARAMS3.filter((param) => config[param]).map((param) => {
        const { value, unit } = this._readSensor(param);
        const range = species?.ranges[param];
        if (param === "illuminance") {
          const averages = lightState?.status === "ready" ? lightState.averages : void 0;
          const judged = averages?.[LIGHT_VERDICT_PERIOD];
          const judgedText = judged === void 0 ? "unavailable" : String(Math.round(judged));
          return { param, value, unit, range, status: evaluate(judgedText, range), judged: judgedText, averages };
        }
        return { param, value, unit, range, status: evaluate(value, range) };
      });
      const battery = config.battery ? this._readSensor("battery") : null;
      const areaName = this._areaName();
      const resolvedImage = this._imageSource();
      const imageSource = resolvedImage && resolvedImage !== this._failedImage ? resolvedImage : "";
      const renderKey = JSON.stringify([
        config,
        speciesState,
        rows.map((row) => [row.value, row.unit, row.judged, row.averages]),
        lightState?.status,
        battery,
        areaName,
        language,
        imageSource
      ]);
      if (renderKey === this._renderKey) {
        return;
      }
      this._renderKey = renderKey;
      const root = this._ensureShadow();
      const focusedEntity = root.activeElement?.dataset?.entity;
      const name = config.name ?? t.defaultName;
      const photo = imageSource ? `<img src="${escapeHtml(imageSource)}" alt="${escapeHtml(name)}">` : `<div class="ph" aria-hidden="true">🌱</div>`;
      const batteryHtml = battery && !isUnavailable(battery.value) ? `<span class="lbl"><span class="ico">${ICONS.battery}</span><span>${t.sensorBattery} <bdi dir="ltr">${escapeHtml(formatReading(battery.value, language))} ${escapeHtml(battery.unit)}</bdi></span></span>` : "";
      let notice = "";
      if (species) {
        notice = `${t.source}: ${escapeHtml(species.source)}`;
      } else if (speciesState.status === "error" && speciesState.message) {
        notice = escapeHtml(speciesState.message);
      }
      const speciesLine = species ? species.name : normalizePid(config.species) || t.noSpecies;
      const areaHtml = areaName ? `<span class="area">${ICONS.pin}${escapeHtml(areaName)}</span>` : "";
      const noticeHtml = notice ? `<div class="notice">${notice}</div>` : "";
      root.innerHTML = `
      <style>${STYLE}</style>
      <div class="card" dir="${t.rtl ? "rtl" : "ltr"}" role="group" aria-label="${escapeHtml(name)}">
        <div class="top">${photo}<div><div class="titleline"><span class="name">${escapeHtml(name)}</span>${areaHtml}</div>
          <div class="species">${escapeHtml(speciesLine)}</div></div></div>
        ${this._summary(language, speciesState, rows)}
        ${rows.map((row) => this._row(row, t, language, speciesState.status === "loading")).join("")}
        <div class="foot">${batteryHtml}</div>
        ${noticeHtml}
      </div>`;
      root.querySelector("img")?.addEventListener("error", () => {
        this._failedImage = imageSource;
        this._render();
      });
      if (focusedEntity) {
        for (const head of root.querySelectorAll(".head")) {
          if (head.dataset.entity === focusedEntity) {
            head.focus();
            break;
          }
        }
      }
    }
  };
  var PlantCareCardEditor = class extends HTMLElement {
    _config;
    _hass;
    _form;
    _search = "";
    _results = [];
    _note = "";
    _timer;
    _searchRun = 0;
    setConfig(config) {
      this._config = config;
      this._render();
    }
    set hass(hass) {
      this._hass = hass;
      if (this._form) {
        this._form.hass = hass;
      }
    }
    _strings() {
      return STRINGS[resolveLanguage(this._hass?.language)];
    }
    /** The built-in list, then search results, plus the species already chosen so the dropdown can show it. */
    _speciesOptions() {
      const options = bundledOptions();
      for (const result of this._results) {
        if (!options.some((option) => option.value === result.value)) {
          options.push(result);
        }
      }
      const configured = typeof this._config?.species === "string" ? this._config.species.trim() : "";
      if (configured && !options.some((option) => option.value === configured)) {
        options.unshift({ value: configured, label: configured });
      }
      return options;
    }
    _schema() {
      const entity = (name, deviceClass) => ({
        name,
        selector: { entity: { domain: "sensor", ...deviceClass ? { device_class: deviceClass } : {} } }
      });
      return [
        { name: "name", selector: { text: {} } },
        { name: "search", selector: { text: {} } },
        {
          name: "species",
          selector: { select: { mode: "dropdown", custom_value: true, options: this._speciesOptions() } }
        },
        { name: "image", selector: { media: { accept: ["image/*"] } } },
        entity("moisture", "moisture"),
        entity("temperature", "temperature"),
        entity("illuminance", "illuminance"),
        entity("conductivity"),
        entity("battery", "battery")
      ];
    }
    /** Typing in the search box looks species up in Open Plantbook, once the typing pauses. */
    _onSearch(text) {
      this._search = text;
      clearTimeout(this._timer);
      this._searchRun += 1;
      if (text.trim().length < SEARCH_MIN_LENGTH) {
        this._results = [];
        this._note = "";
        this._render();
        return;
      }
      this._timer = setTimeout(() => {
        void this._runSearch(text.trim());
      }, SEARCH_DEBOUNCE_MS);
    }
    async _runSearch(text) {
      const run = ++this._searchRun;
      const t = this._strings();
      try {
        const hass = this._hass;
        if (!hass) {
          return;
        }
        const result = await hass.callWS({
          type: "call_service",
          domain: "openplantbook",
          service: "search",
          service_data: { alias: text },
          return_response: true
        });
        if (run !== this._searchRun) {
          return;
        }
        this._results = searchOptions(result?.response);
        this._note = this._results.length === 0 ? t.noResults : "";
      } catch (error) {
        if (run !== this._searchRun) {
          return;
        }
        this._results = [];
        this._note = describeFailure(error).kind === "integration" ? t.noIntegration : t.lookupFailed;
      }
      this._render();
    }
    _render() {
      if (!this._form) {
        const form = document.createElement("ha-form");
        this._form = form;
        form.computeLabel = (schema) => {
          const labels = this._strings().editor;
          return labels[schema.name] ?? schema.name;
        };
        form.computeHelper = (schema) => schema.name === "search" ? this._note : "";
        form.addEventListener("value-changed", (event) => {
          const { search, ...config } = event.detail.value;
          if ((search ?? "") !== this._search) {
            this._onSearch(search ?? "");
          }
          this.dispatchEvent(
            new CustomEvent("config-changed", {
              detail: { config },
              bubbles: true,
              composed: true
            })
          );
        });
        this.appendChild(form);
      }
      this._form.hass = this._hass;
      this._form.data = { ...this._config, search: this._search };
      this._form.schema = this._schema();
    }
  };
  customElements.define(CARD_TAG, PlantCareCard);
  customElements.define(EDITOR_TAG, PlantCareCardEditor);
  window.customCards = window.customCards ?? [];
  window.customCards.push({
    type: CARD_TAG,
    name: "Plant Care Card",
    description: "Compares plant sensor readings with the requirements of the chosen species: a built-in list, plus Open Plantbook when installed.",
    preview: false
  });
  console.info(
    `%c PLANT-CARE-CARD %c ${CARD_VERSION} `,
    "color:white;background:#2e7d32;font-weight:700",
    "color:#2e7d32"
  );
})();
