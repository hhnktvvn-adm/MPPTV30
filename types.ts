export interface MpptData {
  panelVoltage: number;
  panelCurrent: number;
  panelPower: number;
  batteryVoltage: number;
  batteryCurrent: number;
  temperature: number;
  totalEnergy: number;
  timestamp: number;
  status: string;
  deviceStatus: number;
}

export interface HistoricalDataPoint {
  time: Date;
  power: number;
  batteryVoltage: number;
  batteryCurrent: number;
}

export interface MonthlyDataPoint {
  day: number;
  year: number;
  energy: number;
  avgVoltage: number;
  avgCurrent: number;
}

export interface YearlyDataPoint {
  month: string;
  energy: number;
  avgVoltage: number;
  avgCurrent: number;
}

export interface Device {
  id: string;
  name: string;
  token: string;
}

// Fix: Add the User interface to be used across authentication components.
export interface User {
  username: string;
  password: string;
  securityCode: string;
}
