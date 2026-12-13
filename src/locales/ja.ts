import type { Strings } from "./types.ts";

export const ja: Strings = {
  rtl: false,
  labels: {
    moisture: "土壌水分",
    temperature: "温度",
    illuminance: "光",
    conductivity: "栄養分(EC)",
    battery: "バッテリー",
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
  exampleValues: "品種の範囲は例示の値で、検証されていません。",
  noSpecies: "品種が選択されていません",
  defaultName: "植物",
  advice: {
    moisture: {
      low: { title: "水をあげましょう", detail: "土がこの品種の好みより乾いています。" },
      high: { title: "土を乾かしましょう", detail: "水やりを控えて、水はけを確認してください。" },
    },
    temperature: {
      low: { title: "暖かい場所へ移しましょう", detail: "すきま風や冷たい窓から離してください。" },
      high: { title: "熱源から遠ざけましょう", detail: "暖房器具や真昼の直射日光を避けてください。" },
    },
    illuminance: {
      low: { title: "もっと光を当てましょう", detail: "窓に近づけるか、植物用ライトを追加してください。" },
      high: { title: "直射日光を避けましょう", detail: "窓から離すか、カーテンを使ってください。" },
    },
    conductivity: {
      low: { title: "軽く肥料をあげましょう", detail: "土の中の栄養分が少なくなっています。" },
      high: { title: "土を水で洗い流しましょう", detail: "数値が下がるまで肥料を控えてください。" },
    },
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
  },
};
