// VibeAir Environmental Intelligence Shared Types

export type AirQualityStatus = 'GOOD' | 'MODERATE' | 'HAZARDOUS';

export interface PollutantComponents {
  pm2_5: number;
  pm10: number;
  co: number;
  no2: number;
  o3: number;
}

export interface AirQualityData {
  aqi: number;
  status: AirQualityStatus;
  location: string;
  coordinates: { lat: number; lon: number };
  components: PollutantComponents;
  timestamp: string;
}

export interface HardwareDevice {
  id: string;
  name: string;
  location: string;
  icon: string;
  active: boolean;
  statusColor: 'primary' | 'error' | 'secondary';
  type: 'sensor' | 'home_mini';
}

export interface AirQualityLog {
  id: string;
  timestamp: string;
  aqi: number;
  status: AirQualityStatus;
  pm25: number;
}

export interface SystemConfig {
  aqiThreshold: boolean;
  healthWarnings: boolean;
  deviceHealth: boolean;
  autoUpdates: boolean;
}

export interface HealthAdvice {
  icon: string;
  title: string;
  desc: string;
  statusColor?: string;
  statusText?: string;
  progress?: number;
}

export type ActiveView = 'dashboard' | 'logs' | 'insights' | 'settings';
