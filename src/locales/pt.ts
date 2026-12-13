import type { Strings } from "./types.ts";

export const pt: Strings = {
  rtl: false,
  labels: {
    moisture: "Umidade do solo",
    temperature: "Temperatura",
    illuminance: "Luz",
    conductivity: "Nutrientes (EC)",
    battery: "Bateria",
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
  exampleValues: "As faixas da espécie são valores de exemplo, não verificados.",
  noSpecies: "Nenhuma espécie selecionada",
  defaultName: "Planta",
  advice: {
    moisture: {
      low: { title: "Regue a planta", detail: "O solo está mais seco do que esta espécie gosta." },
      high: { title: "Deixe o solo secar", detail: "Pare de regar e verifique a drenagem." },
    },
    temperature: {
      low: { title: "Leve para um lugar mais quente", detail: "Mantenha longe de correntes de ar e janelas frias." },
      high: { title: "Afaste do calor", detail: "Evite aquecedores e o sol forte do meio-dia." },
    },
    illuminance: {
      low: { title: "Dê mais luz", detail: "Aproxime de uma janela ou use uma lâmpada de cultivo." },
      high: { title: "Proteja do sol direto", detail: "Afaste da janela ou use uma cortina." },
    },
    conductivity: {
      low: { title: "Adube de leve", detail: "O nível de nutrientes no solo está baixo." },
      high: { title: "Lave o solo com água", detail: "Pause a adubação até o nível baixar." },
    },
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
  },
};
