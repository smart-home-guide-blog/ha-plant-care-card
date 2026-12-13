import type { Strings } from "./types.ts";

export const zhHans: Strings = {
  rtl: false,
  labels: {
    moisture: "土壤湿度",
    temperature: "温度",
    illuminance: "光照",
    conductivity: "养分（EC）",
    battery: "电池",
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
  exampleValues: "品种范围为示例值，未经验证。",
  noSpecies: "未选择品种",
  defaultName: "植物",
  advice: {
    moisture: {
      low: { title: "给植物浇水", detail: "土壤比该品种喜欢的更干。" },
      high: { title: "让土壤变干", detail: "暂停浇水并检查排水。" },
    },
    temperature: {
      low: { title: "移到更暖和的地方", detail: "远离穿堂风和冷窗。" },
      high: { title: "远离热源", detail: "避开暖气片和正午直射阳光。" },
    },
    illuminance: {
      low: { title: "增加光照", detail: "移近窗边或加装植物补光灯。" },
      high: { title: "避免阳光直射", detail: "远离窗户或拉上窗帘。" },
    },
    conductivity: {
      low: { title: "少量施肥", detail: "土壤养分水平偏低。" },
      high: { title: "用清水冲洗土壤", detail: "暂停施肥，直到水平下降。" },
    },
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
  },
};
