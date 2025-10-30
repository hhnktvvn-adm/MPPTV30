import { MpptData } from '../types';

const BLYNK_API_URL = 'https://blynk.cloud/external/api';

// Ánh xạ giữa các chân ảo của Blynk và thuộc tính trong MpptData
// Dựa trên phân tích mã ESP32 và các yêu cầu trước đó
const VPIN_MAP = {
  panelVoltage: 3,    // V3: voltageInput
  panelCurrent: 4,    // V4: currentInput
  batteryVoltage: 5,  // V5: voltageOutput
  batteryCurrent: 6,  // V6: currentOutput
  temperature: 7,     // V7: temperature
  totalEnergy: 8,     // V8: Wh/1000
  deviceStatus: 9,    // V9: Trạng thái (đèn nháy)
  panelPower: 1,      // V1: powerInput
};

export const fetchLatestDataFromBlynk = async (token: string): Promise<MpptData> => {
  const pinsToFetch = Object.values(VPIN_MAP).map(pin => `v${pin}`);
  const url = `${BLYNK_API_URL}/get?token=${token}&${pinsToFetch.join('&')}`;

  const response = await fetch(url);

  if (!response.ok) {
    if (response.status === 400) {
        throw new Error('Auth Token không hợp lệ hoặc thiết bị đang ngoại tuyến.');
    }
    throw new Error(`Lỗi kết nối tới Blynk API: ${response.statusText}`);
  }

  const data = await response.json();

  // Chuyển đổi dữ liệu từ Blynk sang định dạng MpptData
  const formattedData: MpptData = {
    panelVoltage: Number(data[`v${VPIN_MAP.panelVoltage}`] || 0),
    panelCurrent: Number(data[`v${VPIN_MAP.panelCurrent}`] || 0),
    panelPower: Number(data[`v${VPIN_MAP.panelPower}`] || 0),
    batteryVoltage: Number(data[`v${VPIN_MAP.batteryVoltage}`] || 0),
    batteryCurrent: Number(data[`v${VPIN_MAP.batteryCurrent}`] || 0),
    temperature: Number(data[`v${VPIN_MAP.temperature}`] || 0),
    totalEnergy: Number(data[`v${VPIN_MAP.totalEnergy}`] || 0),
    deviceStatus: Number(data[`v${VPIN_MAP.deviceStatus}`] || 0),
    timestamp: Date.now(),
    status: Number(data[`v${VPIN_MAP.deviceStatus}`] || 0) > 0 ? 'Trực tuyến' : 'Ngoại tuyến',
  };

  return formattedData;
};

// Lưu ý: API Blynk miễn phí có giới hạn lớn về việc lấy dữ liệu lịch sử.
// Các hàm lấy dữ liệu tháng/năm sẽ cần được điều chỉnh nếu bạn có gói trả phí
// hoặc một giải pháp lưu trữ dữ liệu riêng. Hiện tại, chúng ta sẽ giữ mô phỏng cho chúng.