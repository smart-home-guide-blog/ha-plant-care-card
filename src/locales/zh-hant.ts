import type { Strings } from "./types.ts";

export const zhHant: Strings = {
  rtl: false,
  labels: {
    moisture: "土壤濕度",
    temperature: "溫度",
    illuminance: "光照",
    conductivity: "養分（EC）",
    battery: "電池",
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
  exampleValues: "品種範圍為範例值，未經驗證。",
  noSpecies: "未選擇品種",
  defaultName: "植物",
  advice: {
    moisture: {
      low: { title: "幫植物澆水", detail: "土壤比該品種喜歡的更乾。" },
      high: { title: "讓土壤變乾", detail: "暫停澆水並檢查排水。" },
    },
    temperature: {
      low: { title: "移到更溫暖的地方", detail: "遠離穿堂風與冷窗。" },
      high: { title: "遠離熱源", detail: "避開暖氣與正午直射陽光。" },
    },
    illuminance: {
      low: { title: "增加光照", detail: "移近窗邊或加裝植物補光燈。" },
      high: { title: "避免陽光直射", detail: "遠離窗戶或拉上窗簾。" },
    },
    conductivity: {
      low: { title: "少量施肥", detail: "土壤養分偏低。" },
      high: { title: "用清水沖洗土壤", detail: "暫停施肥，直到數值下降。" },
    },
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
  },
};
