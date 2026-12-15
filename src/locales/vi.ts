import type { Strings } from "./types.ts";

export const vi: Strings = {
  rtl: false,
  labels: {
    moisture: "Độ ẩm đất",
    temperature: "Nhiệt độ",
    illuminance: "Ánh sáng",
    conductivity: "Dinh dưỡng (EC)",
    battery: "Pin",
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
  lightNoStats:
    "Ánh sáng được đánh giá theo mức trung bình theo ngày, tuần và tháng. Cảm biến này chưa có thống kê dài hạn.",
  advice: {
    moisture: {
      low: { title: "Hãy tưới cây", detail: "Đất khô hơn mức loài này ưa thích." },
      high: { title: "Để đất khô bớt", detail: "Tạm ngừng tưới và kiểm tra thoát nước." },
    },
    temperature: {
      low: { title: "Chuyển đến nơi ấm hơn", detail: "Tránh gió lùa và cửa sổ lạnh." },
      high: { title: "Tránh xa nguồn nhiệt", detail: "Tránh lò sưởi và nắng gắt buổi trưa." },
    },
    illuminance: {
      low: { title: "Cho thêm ánh sáng", detail: "Đặt gần cửa sổ hơn hoặc dùng đèn trồng cây." },
      high: { title: "Che nắng trực tiếp", detail: "Dời xa cửa sổ hoặc dùng rèm." },
    },
    conductivity: {
      low: { title: "Bón phân nhẹ", detail: "Hàm lượng dinh dưỡng trong đất thấp." },
      high: { title: "Xả đất bằng nước", detail: "Ngừng bón phân cho đến khi mức giảm xuống." },
    },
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
    search: "Tìm trong Open Plantbook",
  },
};
