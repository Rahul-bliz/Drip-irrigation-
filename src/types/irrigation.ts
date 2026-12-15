export interface CropProfile {
  id: string;
  name: string;
  category: 'Vegetable' | 'Grain' | 'Cash Crop' | 'Fruit' | 'Tuber';
  iconName: string;
  minMoisture: number; // Trigger threshold (%)
  targetMoisture: number; // Turn off threshold (%)
  waterConsumptionLitersPerDay: number;
  rootDepthCm: number;
  growthStage: 'Germination' | 'Vegetative' | 'Flowering' | 'Maturity';
  description: string;
  recommendedSoil: string;
  colorScheme: string;
}

export interface ZoneData {
  id: string;
  name: string;
  crop: CropProfile;
  moisture: number;
  temperature: number;
  humidity: number;
  valveOpen: boolean;
  sunlightLux: number;
}

export interface TelemetryPoint {
  timeLabel: string;
  timestamp: number;
  moisture: number;
  temperature: number;
  humidity: number;
  pumpFlowRate: number;
  tankLevel: number;
}

export interface PumpState {
  isRunning: boolean;
  mode: 'auto' | 'manual';
  flowRateLpm: number; // Liters per minute
  powerWatts: number;
  activeSeconds: number;
  totalLitersDispensed: number;
  autoTriggerReason?: string;
  health: 'Normal' | 'Warning' | 'Thermal Overload Risk';
}

export interface TankState {
  currentLiters: number;
  maxCapacityLiters: number;
  levelPercent: number;
  isFilling: boolean;
  isLow: boolean;
  refillRateLpm: number;
}

export interface IrrigationLog {
  id: string;
  timestamp: string;
  zoneName: string;
  cropName: string;
  triggerType: 'Auto (Threshold)' | 'Manual Override' | 'Simulated Weather';
  durationSeconds: number;
  waterUsedLiters: number;
  waterSavedLiters: number; // Compared to conventional flood irrigation
  startMoisture: number;
  endMoisture: number;
  status: 'Completed' | 'Aborted (Low Water)' | 'Active';
}

export interface AlertNotification {
  id: string;
  timestamp: string;
  type: 'critical' | 'warning' | 'info' | 'success';
  title: string;
  message: string;
  read: boolean;
  source: 'Soil Sensor' | 'Water Tank' | 'Pump Controller' | 'Climate';
}

export interface SystemSettings {
  minMoistureThreshold: number; // When moisture drops below this, pump starts
  targetMoistureLevel: number; // When moisture reaches this, pump stops
  tankLowThresholdPercent: number; // Safety cutoff
  pumpMaxFlowLpm: number;
  soundAlerts: boolean;
  autoCutoffTimerMinutes: number;
  rainSensorBypass: boolean;
}

export type WeatherScenario = 'normal' | 'drought' | 'rainy' | 'heatwave' | 'overcast';
