import type { Strings } from "./types.ts";

export const ko: Strings = {
  rtl: false,
  labels: {
    moisture: "토양 수분",
    temperature: "온도",
    illuminance: "빛",
    conductivity: "영양분(EC)",
    battery: "배터리",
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
  exampleValues: "품종 범위는 예시 값이며 검증되지 않았습니다.",
  noSpecies: "선택된 품종 없음",
  defaultName: "식물",
  advice: {
    moisture: {
      low: { title: "물을 주세요", detail: "흙이 이 품종이 좋아하는 것보다 건조합니다." },
      high: { title: "흙을 말려 주세요", detail: "물주기를 멈추고 배수를 확인하세요." },
    },
    temperature: {
      low: { title: "더 따뜻한 곳으로 옮기세요", detail: "외풍과 차가운 창가를 피하세요." },
      high: { title: "열원에서 멀리 두세요", detail: "난방기구와 한낮의 직사광선을 피하세요." },
    },
    illuminance: {
      low: { title: "빛을 더 주세요", detail: "창가에 가까이 두거나 식물 조명을 추가하세요." },
      high: { title: "직사광선을 피해 주세요", detail: "창에서 멀리 두거나 커튼을 사용하세요." },
    },
    conductivity: {
      low: { title: "비료를 조금 주세요", detail: "흙의 영양분 수준이 낮습니다." },
      high: { title: "흙을 물로 씻어 내세요", detail: "수치가 내려갈 때까지 비료를 멈추세요." },
    },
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
  },
};
