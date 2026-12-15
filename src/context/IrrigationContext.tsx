import React, { createContext, useContext, useState, useEffect, useRef, useCallback } from 'react';
import {
  CropProfile,
  TelemetryPoint,
  PumpState,
  TankState,
  IrrigationLog,
  AlertNotification,
  SystemSettings,
  WeatherScenario,
  ZoneData,
} from '../types/irrigation';
import { CROPS_CATALOG } from '../data/crops';

interface IrrigationContextType {
  // Current Crop & Zones
  selectedCrop: CropProfile;
  setSelectedCrop: (crop: CropProfile) => void;
  zones: ZoneData[];
  activeZoneId: string;
  setActiveZoneId: (id: string) => void;

  // Real-time Sensor Values
  soilMoisture: number;
  temperature: number;
  humidity: number;
  heatIndex: number;
  evapotranspirationIndex: 'Low' | 'Moderate' | 'High' | 'Severe';

  // Tank & Pump
  tankState: TankState;
  pumpState: PumpState;
  togglePumpManual: () => void;
  setSystemMode: (mode: 'auto' | 'manual') => void;
  refillTank: (amountLiters?: number) => void;
  drainTank: (amountLiters?: number) => void;

  // Telemetry & Logs
  telemetryHistory: TelemetryPoint[];
  irrigationLogs: IrrigationLog[];
  waterSavedTodayLiters: number;
  totalWaterUsedTodayLiters: number;
  clearHistory: () => void;
  exportLogsToCSV: () => void;

  // Alerts
  alerts: AlertNotification[];
  dismissAlert: (id: string) => void;
  clearAllAlerts: () => void;

  // Settings
  settings: SystemSettings;
  updateSettings: (newSettings: Partial<SystemSettings>) => void;
  applyCropThresholds: (crop: CropProfile) => void;

  // Simulation Controls
  isSimulationActive: boolean;
  setIsSimulationActive: (active: boolean) => void;
  simulationSpeed: number;
  setSimulationSpeed: (speed: number) => void;
  weatherScenario: WeatherScenario;
  setWeatherScenario: (scenario: WeatherScenario) => void;
  overrideSoilMoisture: (val: number) => void;
  overrideTemperature: (val: number) => void;
  overrideHumidity: (val: number) => void;
  overrideTankLevel: (val: number) => void;
  resetSimulationDefaults: () => void;
}

const IrrigationContext = createContext<IrrigationContextType | undefined>(undefined);

// Web Audio sound generator for alerts (gentle synthetic tone)
function playAlertTone(type: 'warning' | 'pumpOn' | 'pumpOff') {
  try {
    const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextClass) return;
    const ctx = new AudioContextClass();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.connect(gain);
    gain.connect(ctx.destination);

    if (type === 'pumpOn') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(440, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.15);
      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.001, ctx.currentTime + 0.2);
      osc.start();
      osc.stop(ctx.currentTime + 0.2);
    } else if (type === 'pumpOff') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(880, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(440, ctx.currentTime + 0.15);
      gain.gain.setValueAtTime(0.06, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.001, ctx.currentTime + 0.2);
      osc.start();
      osc.stop(ctx.currentTime + 0.2);
    } else if (type === 'warning') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(587.33, ctx.currentTime); // D5
      osc.frequency.setValueAtTime(659.25, ctx.currentTime + 0.1); // E5
      gain.gain.setValueAtTime(0.1, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.001, ctx.currentTime + 0.25);
      osc.start();
      osc.stop(ctx.currentTime + 0.25);
    }
  } catch {
    // Audio context may be restricted before user gesture
  }
}

export const IrrigationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const defaultCrop = CROPS_CATALOG[0]; // Tomato

  const [selectedCrop, setSelectedCrop] = useState<CropProfile>(defaultCrop);
  const [activeZoneId, setActiveZoneId] = useState<string>('zone-1');

  // Multi-zone configuration
  const [zones, setZones] = useState<ZoneData[]>([
    {
      id: 'zone-1',
      name: 'North Acre - Tomato Plot',
      crop: CROPS_CATALOG[0],
      moisture: 38,
      temperature: 28.5,
      humidity: 58,
      valveOpen: false,
      sunlightLux: 62000,
    },
    {
      id: 'zone-2',
      name: 'Greenhouse Polyhouse - Strawberries',
      crop: CROPS_CATALOG[6],
      moisture: 62,
      temperature: 24.2,
      humidity: 75,
      valveOpen: false,
      sunlightLux: 45000,
    },
    {
      id: 'zone-3',
      name: 'East Field - Wheat Canopy',
      crop: CROPS_CATALOG[1],
      moisture: 48,
      temperature: 27.0,
      humidity: 52,
      valveOpen: false,
      sunlightLux: 59000,
    },
  ]);

  // Main active sensor telemetry
  const [soilMoisture, setSoilMoisture] = useState<number>(38); // Starts slightly below tomato threshold (42%) to demonstrate automatic trigger!
  const [temperature, setTemperature] = useState<number>(28.4);
  const [humidity, setHumidity] = useState<number>(55);
  const [weatherScenario, setWeatherScenario] = useState<WeatherScenario>('normal');

  // Tank state: 2,500L max, currently at 1,850L (74%)
  const [tankState, setTankState] = useState<TankState>({
    currentLiters: 1850,
    maxCapacityLiters: 2500,
    levelPercent: 74,
    isFilling: false,
    isLow: false,
    refillRateLpm: 35,
  });

  // Pump state
  const [pumpState, setPumpState] = useState<PumpState>({
    isRunning: false,
    mode: 'auto',
    flowRateLpm: 18.5,
    powerWatts: 350,
    activeSeconds: 0,
    totalLitersDispensed: 142.5,
    autoTriggerReason: undefined,
    health: 'Normal',
  });

  // System Settings
  const [settings, setSettings] = useState<SystemSettings>({
    minMoistureThreshold: defaultCrop.minMoisture, // 42%
    targetMoistureLevel: defaultCrop.targetMoisture, // 72%
    tankLowThresholdPercent: 12, // Cutoff under 12%
    pumpMaxFlowLpm: 20.0,
    soundAlerts: true,
    autoCutoffTimerMinutes: 30,
    rainSensorBypass: false,
  });

  // Simulation controls
  const [isSimulationActive, setIsSimulationActive] = useState<boolean>(true);
  const [simulationSpeed, setSimulationSpeed] = useState<number>(1); // 1x, 2x, 5x, 10x

  // Historical telemetry
  const [telemetryHistory, setTelemetryHistory] = useState<TelemetryPoint[]>(() => {
    // Generate initial 15 points
    const now = Date.now();
    const list: TelemetryPoint[] = [];
    for (let i = 14; i >= 0; i--) {
      const t = new Date(now - i * 15000);
      list.push({
        timeLabel: t.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
        timestamp: t.getTime(),
        moisture: +(38 + Math.sin(i / 2) * 4).toFixed(1),
        temperature: +(28.0 + Math.cos(i / 3) * 1.5).toFixed(1),
        humidity: +(55 + Math.sin(i / 4) * 5).toFixed(1),
        pumpFlowRate: 0,
        tankLevel: +(75 - (14 - i) * 0.1).toFixed(1),
      });
    }
    return list;
  });

  // Irrigation logs
  const [irrigationLogs, setIrrigationLogs] = useState<IrrigationLog[]>([
    {
      id: 'log-1',
      timestamp: new Date(Date.now() - 4800000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      zoneName: 'North Acre - Tomato Plot',
      cropName: 'Tomato (Solanum lycopersicum)',
      triggerType: 'Auto (Threshold)',
      durationSeconds: 380,
      waterUsedLiters: 117.2,
      waterSavedLiters: 175.8, // 60% saved compared to flood
      startMoisture: 36,
      endMoisture: 72,
      status: 'Completed',
    },
    {
      id: 'log-2',
      timestamp: new Date(Date.now() - 12400000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      zoneName: 'Greenhouse Polyhouse',
      cropName: 'Strawberry',
      triggerType: 'Manual Override',
      durationSeconds: 210,
      waterUsedLiters: 64.8,
      waterSavedLiters: 97.2,
      startMoisture: 48,
      endMoisture: 78,
      status: 'Completed',
    },
  ]);

  // Alert Notifications
  const [alerts, setAlerts] = useState<AlertNotification[]>([
    {
      id: 'alt-init',
      timestamp: 'Just now',
      type: 'info',
      title: 'Smart Controller Active',
      message: 'Autonomous closed-loop soil moisture regulation initialized in Simulation Mode.',
      read: false,
      source: 'Pump Controller',
    },
  ]);

  // Current session tracking
  const currentSessionStartMoistureRef = useRef<number>(38);
  const sessionStartTimeRef = useRef<number>(Date.now());

  // Calculated Heat Index (approx formula)
  const heatIndex = +(temperature + 0.5555 * ((humidity / 100) * 6.112 * Math.exp((17.67 * temperature) / (temperature + 243.5)) - 10)).toFixed(1);

  // Evapotranspiration index calculation
  let evapotranspirationIndex: 'Low' | 'Moderate' | 'High' | 'Severe' = 'Moderate';
  if (temperature > 34 || (temperature > 30 && humidity < 35)) {
    evapotranspirationIndex = 'Severe';
  } else if (temperature > 28 || humidity < 45) {
    evapotranspirationIndex = 'High';
  } else if (temperature < 22 && humidity > 60) {
    evapotranspirationIndex = 'Low';
  }

  // Water savings stats
  const totalWaterUsedTodayLiters = +(
    irrigationLogs.reduce((acc, log) => acc + log.waterUsedLiters, 0) +
    (pumpState.isRunning ? (pumpState.activeSeconds * (pumpState.flowRateLpm / 60)) : 0)
  ).toFixed(1);

  const waterSavedTodayLiters = +(
    irrigationLogs.reduce((acc, log) => acc + log.waterSavedLiters, 0) +
    (pumpState.isRunning ? (pumpState.activeSeconds * (pumpState.flowRateLpm / 60) * 1.5) : 0)
  ).toFixed(1);

  const addAlert = useCallback((type: AlertNotification['type'], title: string, message: string, source: AlertNotification['source']) => {
    const newAlert: AlertNotification = {
      id: `alert-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
      type,
      title,
      message,
      read: false,
      source,
    };
    setAlerts((prev) => [newAlert, ...prev.slice(0, 19)]);
    if (settings.soundAlerts) {
      playAlertTone(type === 'critical' ? 'warning' : 'warning');
    }
  }, [settings.soundAlerts]);

  // Mode switching
  const setSystemMode = (mode: 'auto' | 'manual') => {
    setPumpState((prev) => ({
      ...prev,
      mode,
    }));
    addAlert('info', `Switched to ${mode.toUpperCase()} Mode`, `Irrigation logic is now controlled ${mode === 'auto' ? 'by automated threshold rules' : 'manually by operator'}.`, 'Pump Controller');
  };

  // Manual pump toggle
  const togglePumpManual = () => {
    if (!pumpState.isRunning) {
      // Check tank level before turning on
      if (tankState.levelPercent <= settings.tankLowThresholdPercent) {
        addAlert('critical', 'Pump Start Prevented', 'Water tank is critically low! Refill reservoir before activating pump to prevent cavitation burn.', 'Water Tank');
        return;
      }
      currentSessionStartMoistureRef.current = soilMoisture;
      sessionStartTimeRef.current = Date.now();
      setPumpState((prev) => ({
        ...prev,
        isRunning: true,
        activeSeconds: 0,
        autoTriggerReason: 'Manual operator command',
      }));
      if (settings.soundAlerts) playAlertTone('pumpOn');
      addAlert('info', 'Water Pump Activated', 'Pump manually energized at 18.5 L/min.', 'Pump Controller');
    } else {
      // Turn pump off
      const duration = pumpState.activeSeconds;
      const waterUsed = +((duration * (pumpState.flowRateLpm / 60))).toFixed(1);
      const waterSaved = +(waterUsed * 1.5).toFixed(1);

      if (duration > 3) {
        const newLog: IrrigationLog = {
          id: `log-${Date.now()}`,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          zoneName: 'North Acre - Tomato Plot',
          cropName: selectedCrop.name,
          triggerType: pumpState.mode === 'auto' ? 'Auto (Threshold)' : 'Manual Override',
          durationSeconds: duration,
          waterUsedLiters: Math.max(waterUsed, 0.5),
          waterSavedLiters: Math.max(waterSaved, 0.75),
          startMoisture: Math.round(currentSessionStartMoistureRef.current),
          endMoisture: Math.round(soilMoisture),
          status: 'Completed',
        };
        setIrrigationLogs((prev) => [newLog, ...prev]);
      }

      setPumpState((prev) => ({
        ...prev,
        isRunning: false,
        activeSeconds: 0,
        autoTriggerReason: undefined,
      }));
      if (settings.soundAlerts) playAlertTone('pumpOff');
      addAlert('info', 'Water Pump De-energized', `Irrigation cycle concluded. Total runtime: ${duration}s.`, 'Pump Controller');
    }
  };

  // Tank refill
  const refillTank = (amountLiters = 500) => {
    setTankState((prev) => {
      const nextLiters = Math.min(prev.maxCapacityLiters, prev.currentLiters + amountLiters);
      const nextPercent = Math.round((nextLiters / prev.maxCapacityLiters) * 100);
      return {
        ...prev,
        currentLiters: nextLiters,
        levelPercent: nextPercent,
        isLow: nextPercent <= settings.tankLowThresholdPercent,
      };
    });
    addAlert('success', 'Reservoir Refilled', `Added ${amountLiters} L to water storage tank. Current capacity: ${tankState.levelPercent}%.`, 'Water Tank');
  };

  const drainTank = (amountLiters = 600) => {
    setTankState((prev) => {
      const nextLiters = Math.max(0, prev.currentLiters - amountLiters);
      const nextPercent = Math.round((nextLiters / prev.maxCapacityLiters) * 100);
      return {
        ...prev,
        currentLiters: nextLiters,
        levelPercent: nextPercent,
        isLow: nextPercent <= settings.tankLowThresholdPercent,
      };
    });
  };

  // Apply crop preset
  const applyCropThresholds = (crop: CropProfile) => {
    setSelectedCrop(crop);
    setSettings((prev) => ({
      ...prev,
      minMoistureThreshold: crop.minMoisture,
      targetMoistureLevel: crop.targetMoisture,
    }));
    addAlert(
      'success',
      `Applied Preset: ${crop.name}`,
      `Thresholds synchronized: Auto-trigger ON at ${crop.minMoisture}%, Auto-shutoff at ${crop.targetMoisture}%.`,
      'Soil Sensor'
    );
  };

  // Weather scenario changer
  const applyWeatherScenario = (scenario: WeatherScenario) => {
    setWeatherScenario(scenario);
    if (scenario === 'rainy') {
      setSoilMoisture((prev) => Math.min(95, prev + 25));
      setHumidity(88);
      setTemperature(21.5);
      refillTank(700);
      addAlert('info', 'Monsoon Rain Injected', 'Rain sensor triggered. Soil moisture replenished naturally. Storage reservoir collected runoff.', 'Climate');
    } else if (scenario === 'drought') {
      setSoilMoisture((prev) => Math.max(15, prev - 22));
      setHumidity(28);
      setTemperature(37.5);
      addAlert('warning', 'Drought / Heatwave Simulated', 'Extreme evapotranspiration induced. Soil drying rate accelerated x3.', 'Climate');
    } else if (scenario === 'heatwave') {
      setTemperature(39.0);
      setHumidity(32);
      addAlert('warning', 'High Heat Wave', 'Temperature spiked to 39°C. Monitor soil moisture depletion.', 'Climate');
    } else if (scenario === 'normal') {
      setTemperature(26.5);
      setHumidity(55);
      addAlert('info', 'Standard Microclimate Restored', 'Ambient conditions balanced.', 'Climate');
    }
  };

  // Manual Overrides for Sliders
  const overrideSoilMoisture = (val: number) => {
    setSoilMoisture(Math.min(100, Math.max(0, +val.toFixed(1))));
  };
  const overrideTemperature = (val: number) => {
    setTemperature(Math.min(50, Math.max(10, +val.toFixed(1))));
  };
  const overrideHumidity = (val: number) => {
    setHumidity(Math.min(100, Math.max(10, +val.toFixed(1))));
  };
  const overrideTankLevel = (val: number) => {
    const clamped = Math.min(100, Math.max(0, val));
    const current = Math.round((clamped / 100) * tankState.maxCapacityLiters);
    setTankState((prev) => ({
      ...prev,
      currentLiters: current,
      levelPercent: clamped,
      isLow: clamped <= settings.tankLowThresholdPercent,
    }));
  };

  // Reset simulation to fresh defaults
  const resetSimulationDefaults = () => {
    setSoilMoisture(38);
    setTemperature(28.0);
    setHumidity(55);
    setWeatherScenario('normal');
    setTankState({
      currentLiters: 1850,
      maxCapacityLiters: 2500,
      levelPercent: 74,
      isFilling: false,
      isLow: false,
      refillRateLpm: 35,
    });
    setPumpState({
      isRunning: false,
      mode: 'auto',
      flowRateLpm: 18.5,
      powerWatts: 350,
      activeSeconds: 0,
      totalLitersDispensed: 142.5,
      autoTriggerReason: undefined,
      health: 'Normal',
    });
    addAlert('info', 'Simulation Reset', 'All sensor variables and tank levels restored to default simulation parameters.', 'Pump Controller');
  };

  // Main simulation heartbeat loop (runs every 1000ms adjusted by simulation speed)
  useEffect(() => {
    if (!isSimulationActive) return;

    const intervalTime = Math.max(200, Math.floor(1000 / simulationSpeed));
    const timer = setInterval(() => {
      // 1. Check Automatic Irrigation Conditions
      if (pumpState.mode === 'auto') {
        // Condition A: Soil Moisture drops below threshold AND tank has water AND pump not running
        if (soilMoisture < settings.minMoistureThreshold && !pumpState.isRunning) {
          if (tankState.levelPercent > settings.tankLowThresholdPercent) {
            currentSessionStartMoistureRef.current = soilMoisture;
            sessionStartTimeRef.current = Date.now();
            setPumpState((prev) => ({
              ...prev,
              isRunning: true,
              activeSeconds: 0,
              autoTriggerReason: `Soil moisture (${soilMoisture.toFixed(1)}%) < Minimum threshold (${settings.minMoistureThreshold}%)`,
            }));
            if (settings.soundAlerts) playAlertTone('pumpOn');
            addAlert(
              'warning',
              'Auto Irrigation Triggered',
              `Soil moisture fell to ${soilMoisture.toFixed(1)}% (Threshold: ${settings.minMoistureThreshold}%). Submersible pump energized.`,
              'Pump Controller'
            );
          } else {
            addAlert(
              'critical',
              'Irrigation Blocked: Tank Empty',
              `Soil moisture is low (${soilMoisture.toFixed(1)}%), but reservoir is below safety limit (${tankState.levelPercent}% <= ${settings.tankLowThresholdPercent}%). Pump held off.`,
              'Water Tank'
            );
          }
        }

        // Condition B: Target Soil Moisture reached while running -> Turn OFF
        if (soilMoisture >= settings.targetMoistureLevel && pumpState.isRunning) {
          const duration = pumpState.activeSeconds;
          const waterUsed = +((duration * (pumpState.flowRateLpm / 60))).toFixed(1);
          const waterSaved = +(waterUsed * 1.5).toFixed(1);

          const newLog: IrrigationLog = {
            id: `log-${Date.now()}`,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            zoneName: 'North Acre - Tomato Plot',
            cropName: selectedCrop.name,
            triggerType: 'Auto (Threshold)',
            durationSeconds: Math.max(duration, 5),
            waterUsedLiters: Math.max(waterUsed, 1.2),
            waterSavedLiters: Math.max(waterSaved, 1.8),
            startMoisture: Math.round(currentSessionStartMoistureRef.current),
            endMoisture: Math.round(soilMoisture),
            status: 'Completed',
          };
          setIrrigationLogs((prev) => [newLog, ...prev]);

          setPumpState((prev) => ({
            ...prev,
            isRunning: false,
            activeSeconds: 0,
            autoTriggerReason: undefined,
          }));
          if (settings.soundAlerts) playAlertTone('pumpOff');
          addAlert(
            'success',
            'Target Moisture Reached',
            `Soil moisture saturated to optimal target (${soilMoisture.toFixed(1)}% >= ${settings.targetMoistureLevel}%). Pump automatically de-energized.`,
            'Pump Controller'
          );
        }
      }

      // Safety Condition: Tank hits empty while pump is running (both in Auto and Manual)
      if (pumpState.isRunning && tankState.levelPercent <= settings.tankLowThresholdPercent) {
        const duration = pumpState.activeSeconds;
        const waterUsed = +((duration * (pumpState.flowRateLpm / 60))).toFixed(1);

        const newLog: IrrigationLog = {
          id: `log-${Date.now()}`,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          zoneName: 'North Acre - Tomato Plot',
          cropName: selectedCrop.name,
          triggerType: pumpState.mode === 'auto' ? 'Auto (Threshold)' : 'Manual Override',
          durationSeconds: Math.max(duration, 5),
          waterUsedLiters: Math.max(waterUsed, 1.0),
          waterSavedLiters: +(waterUsed * 1.4).toFixed(1),
          startMoisture: Math.round(currentSessionStartMoistureRef.current),
          endMoisture: Math.round(soilMoisture),
          status: 'Aborted (Low Water)',
        };
        setIrrigationLogs((prev) => [newLog, ...prev]);

        setPumpState((prev) => ({
          ...prev,
          isRunning: false,
          activeSeconds: 0,
          autoTriggerReason: undefined,
        }));
        if (settings.soundAlerts) playAlertTone('warning');
        addAlert(
          'critical',
          'EMERGENCY CUTOFF: Low Water Level',
          `Water tank dropped to ${tankState.levelPercent}% (Limit: ${settings.tankLowThresholdPercent}%). Pump halted to prevent dry-run impeller burn!`,
          'Water Tank'
        );
      }

      // 2. Physical Sensor Dynamics & Evapotranspiration
      if (pumpState.isRunning) {
        // Pump is dispensing water: moisture goes UP, tank goes DOWN
        const moistureDelta = 0.6 + Math.random() * 0.3; // +0.6% to 0.9% per tick
        setSoilMoisture((prev) => Math.min(100, +(prev + moistureDelta).toFixed(1)));

        // Water consumption from tank: e.g. 18.5 L/min = ~0.31 L/sec
        const litersDispensedTick = +(pumpState.flowRateLpm / 60).toFixed(2);
        setTankState((prev) => {
          const newCurrent = Math.max(0, +(prev.currentLiters - litersDispensedTick).toFixed(1));
          const newPercent = Math.round((newCurrent / prev.maxCapacityLiters) * 100);
          return {
            ...prev,
            currentLiters: newCurrent,
            levelPercent: newPercent,
            isLow: newPercent <= settings.tankLowThresholdPercent,
          };
        });

        // Increment pump runtime
        setPumpState((prev) => ({
          ...prev,
          activeSeconds: prev.activeSeconds + 1,
          totalLitersDispensed: +(prev.totalLitersDispensed + litersDispensedTick).toFixed(1),
        }));
      } else {
        // Pump is OFF: natural drying (evaporation + plant absorption)
        let dryingRate = 0.08; // Base rate
        if (weatherScenario === 'drought') dryingRate = 0.35;
        else if (weatherScenario === 'heatwave') dryingRate = 0.25;
        else if (weatherScenario === 'rainy') dryingRate = -0.05; // Slightly moistens from ambient humidity

        // Random jitter for realistic sensor readings
        const jitter = (Math.random() - 0.48) * 0.04;
        setSoilMoisture((prev) => Math.max(10, Math.min(100, +(prev - dryingRate + jitter).toFixed(1))));
      }

      // Natural tiny ambient temperature & humidity fluctuations
      setTemperature((prev) => {
        const delta = (Math.random() - 0.5) * 0.1;
        return +(prev + delta).toFixed(1);
      });
      setHumidity((prev) => {
        const delta = (Math.random() - 0.5) * 0.2;
        return Math.min(99, Math.max(15, +(prev + delta).toFixed(1)));
      });

      // Update multi-zone readings
      setZones((prev) =>
        prev.map((z) => {
          if (z.id === 'zone-1') {
            return { ...z, moisture: Math.round(soilMoisture) };
          }
          // Slight passive drift for other zones
          const drift = (Math.random() - 0.52) * 0.1;
          return { ...z, moisture: Math.max(15, Math.min(95, +(z.moisture + drift).toFixed(1))) };
        })
      );

      // 3. Append to telemetry history (keep latest 25 samples)
      setTelemetryHistory((prev) => {
        const now = new Date();
        const newPoint: TelemetryPoint = {
          timeLabel: now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
          timestamp: now.getTime(),
          moisture: +soilMoisture.toFixed(1),
          temperature: +temperature.toFixed(1),
          humidity: +humidity.toFixed(1),
          pumpFlowRate: pumpState.isRunning ? pumpState.flowRateLpm : 0,
          tankLevel: tankState.levelPercent,
        };
        const updated = [...prev, newPoint];
        if (updated.length > 25) {
          return updated.slice(updated.length - 25);
        }
        return updated;
      });
    }, intervalTime);

    return () => clearInterval(timer);
  }, [
    isSimulationActive,
    simulationSpeed,
    soilMoisture,
    pumpState.isRunning,
    pumpState.mode,
    pumpState.activeSeconds,
    pumpState.flowRateLpm,
    tankState.levelPercent,
    tankState.maxCapacityLiters,
    settings.minMoistureThreshold,
    settings.targetMoistureLevel,
    settings.tankLowThresholdPercent,
    settings.soundAlerts,
    weatherScenario,
    selectedCrop.name,
    addAlert,
  ]);

  const updateSettings = (newSettings: Partial<SystemSettings>) => {
    setSettings((prev) => ({ ...prev, ...newSettings }));
    if (typeof newSettings.pumpMaxFlowLpm === 'number') {
      const nextFlow = newSettings.pumpMaxFlowLpm;
      setPumpState((prev) => ({ ...prev, flowRateLpm: nextFlow }));
    }
    addAlert('info', 'Irrigation Settings Updated', 'Configured thresholds & flow limits saved.', 'Pump Controller');
  };

  const clearHistory = () => {
    setIrrigationLogs([]);
    addAlert('info', 'History Cleared', 'All past irrigation session logs were wiped.', 'Pump Controller');
  };

  const exportLogsToCSV = () => {
    if (irrigationLogs.length === 0) return;
    const headers = ['Session ID', 'Timestamp', 'Zone', 'Crop', 'Trigger Type', 'Duration (s)', 'Water Used (L)', 'Water Saved (L)', 'Start Moisture (%)', 'End Moisture (%)', 'Status'];
    const rows = irrigationLogs.map((log) => [
      log.id,
      `"${log.timestamp}"`,
      `"${log.zoneName}"`,
      `"${log.cropName}"`,
      `"${log.triggerType}"`,
      log.durationSeconds,
      log.waterUsedLiters,
      log.waterSavedLiters,
      log.startMoisture,
      log.endMoisture,
      `"${log.status}"`,
    ]);
    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `smart_irrigation_logs_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    addAlert('success', 'CSV Export Complete', 'Irrigation logs exported for engineering evaluation.', 'Pump Controller');
  };

  const dismissAlert = (id: string) => {
    setAlerts((prev) => prev.filter((a) => a.id !== id));
  };

  const clearAllAlerts = () => {
    setAlerts([]);
  };

  return (
    <IrrigationContext.Provider
      value={{
        selectedCrop,
        setSelectedCrop,
        zones,
        activeZoneId,
        setActiveZoneId,
        soilMoisture,
        temperature,
        humidity,
        heatIndex,
        evapotranspirationIndex,
        tankState,
        pumpState,
        togglePumpManual,
        setSystemMode,
        refillTank,
        drainTank,
        telemetryHistory,
        irrigationLogs,
        waterSavedTodayLiters,
        totalWaterUsedTodayLiters,
        clearHistory,
        exportLogsToCSV,
        alerts,
        dismissAlert,
        clearAllAlerts,
        settings,
        updateSettings,
        applyCropThresholds,
        isSimulationActive,
        setIsSimulationActive,
        simulationSpeed,
        setSimulationSpeed,
        weatherScenario,
        setWeatherScenario: applyWeatherScenario,
        overrideSoilMoisture,
        overrideTemperature,
        overrideHumidity,
        overrideTankLevel,
        resetSimulationDefaults,
      }}
    >
      {children}
    </IrrigationContext.Provider>
  );
};

export const useIrrigation = () => {
  const context = useContext(IrrigationContext);
  if (!context) {
    throw new Error('useIrrigation must be used within an IrrigationProvider');
  }
  return context;
};
