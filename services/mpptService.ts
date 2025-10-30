import { HistoricalDataPoint, MonthlyDataPoint, YearlyDataPoint } from '../types';

// =================================================================
// Dữ liệu mô phỏng
// Do API Blynk miễn phí có giới hạn, chúng ta sẽ mô phỏng dữ liệu lịch sử
// =================================================================

/**
 * Mô phỏng dữ liệu công suất trong ngày hiện tại.
 * Tạo ra một đường cong hình sin để giống với sản lượng mặt trời.
 */
export const fetchHistoricalData = async (): Promise<HistoricalDataPoint[]> => {
  const data: HistoricalDataPoint[] = [];
  const now = new Date();
  const startOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 0, 0, 0);

  // Chỉ tạo dữ liệu đến thời điểm hiện tại trong ngày
  const hoursSoFar = now.getHours() + now.getMinutes() / 60;

  for (let i = 0; i < hoursSoFar * 12; i++) { // Dữ liệu mỗi 5 phút
    const timestamp = new Date(startOfDay.getTime() + i * 5 * 60 * 1000);
    const hour = timestamp.getHours() + timestamp.getMinutes() / 60;

    // Tạo đường cong giống hình sin, đỉnh điểm lúc 12h trưa
    // Đạt công suất tối đa giả định là 800W
    const peakPower = 800;
    const peakHour = 12;
    const spread = 5; // Độ rộng của đường cong
    let power = 0;
    
    if (hour > (peakHour - spread) && hour < (peakHour + spread)) {
        power = Math.sin((hour - (peakHour - spread)) / (spread * 2) * Math.PI) * peakPower;
    }
    
    // Thêm một chút nhiễu cho thực tế
    power += (Math.random() - 0.5) * 20;
    power = Math.max(0, power); // Đảm bảo công suất không âm

    // Mô phỏng điện áp và dòng sạc
    // Điện áp thường tăng theo đường cong sạc, bắt đầu thấp và tăng dần.
    let batteryVoltage = 25.0; // Giả sử hệ 24V
    if (hour > 6 && hour < 18) { // Giai đoạn sạc chính
      batteryVoltage += ((hour - 6) / 12) * 3.8; // Tăng từ 25V lên ~28.8V
    } else if (hour >= 18) {
        batteryVoltage = 27.5; // Giai đoạn sạc thả nổi (float)
    }
    batteryVoltage += (Math.random() - 0.5) * 0.2; // Thêm nhiễu
    
    // Dòng điện tỷ lệ với công suất và phụ thuộc vào điện áp ắc quy (P = V * I)
    let batteryCurrent = power > 0 ? power / batteryVoltage : 0;
    batteryCurrent += (Math.random() - 0.5) * 0.5; // Thêm nhiễu
    batteryCurrent = Math.max(0, batteryCurrent);

    data.push({
      time: timestamp,
      power: parseFloat(power.toFixed(2)),
      batteryVoltage: parseFloat(batteryVoltage.toFixed(2)),
      batteryCurrent: parseFloat(batteryCurrent.toFixed(2)),
    });
  }

  return Promise.resolve(data);
};

/**
 * Mô phỏng dữ liệu sản lượng hàng ngày trong tháng hiện tại.
 */
export const fetchMonthlyData = async (): Promise<MonthlyDataPoint[]> => {
  const data: MonthlyDataPoint[] = [];
  const now = new Date();
  const currentDay = now.getDate();
  const currentYear = now.getFullYear();

  for (let day = 1; day <= currentDay; day++) {
    // Sản lượng ngẫu nhiên từ 0.5 kWh đến 2.5 kWh mỗi ngày
    const energy = 0.5 + Math.random() * 2; 
    // Thông số sạc trung bình ngẫu nhiên
    const avgVoltage = 26.5 + Math.random() * 1.5;
    const avgCurrent = 5 + Math.random() * 10;
    
    data.push({
      day,
      year: currentYear,
      energy: parseFloat(energy.toFixed(2)),
      avgVoltage: parseFloat(avgVoltage.toFixed(2)),
      avgCurrent: parseFloat(avgCurrent.toFixed(2)),
    });
  }

  return Promise.resolve(data.sort((a, b) => a.day - b.day));
};

/**
 * Mô phỏng dữ liệu sản lượng hàng tháng trong năm hiện tại.
 */
export const fetchYearlyData = async (): Promise<YearlyDataPoint[]> => {
  const data: YearlyDataPoint[] = [];
  const now = new Date();
  const currentMonth = now.getMonth(); // 0-11
  const monthNames = [
    'Th.1', 'Th.2', 'Th.3', 'Th.4', 'Th.5', 'Th.6',
    'Th.7', 'Th.8', 'Th.9', 'Th.10', 'Th.11', 'Th.12'
  ];

  for (let month = 0; month <= currentMonth; month++) {
    // Sản lượng ngẫu nhiên từ 20 kWh đến 60 kWh mỗi tháng
    const energy = 20 + Math.random() * 40;
    // Thông số sạc trung bình ngẫu nhiên
    const avgVoltage = 26.8 + Math.random() * 1.2;
    const avgCurrent = 8 + Math.random() * 8;

    data.push({
      month: monthNames[month],
      energy: parseFloat(energy.toFixed(2)),
      avgVoltage: parseFloat(avgVoltage.toFixed(2)),
      avgCurrent: parseFloat(avgCurrent.toFixed(2)),
    });
  }

  return Promise.resolve(data);
};
