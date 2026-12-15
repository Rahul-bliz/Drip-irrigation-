import React, { useState } from 'react';
import { useIrrigation } from '../context/IrrigationContext';
import {
  Sliders,
  ChevronDown,
  ChevronUp,
  Zap,
  Play,
  Pause,
  RotateCcw,
  Sun,
  Flame,
  CloudRain,
  Cloud,
  Droplet,
  Cylinder,
  Sparkles,
} from 'lucide-react';

export const SimulationControlPanel: React.FC = () => {
  const [isExpanded, setIsExpanded] = useState<boolean>(true);
  const {
    isSimulationActive,
    setIsSimulationActive,
    simulationSpeed,
    setSimulationSpeed,
    weatherScenario,
    setWeatherScenario,
    soilMoisture,
    overrideSoilMoisture,
    temperature,
    overrideTemperature,
    humidity,
    overrideHumidity,
    tankState,
    overrideTankLevel,
    settings,
    refillTank,
    drainTank,
    resetSimulationDefaults,
  } = useIrrigation();

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden mb-6">
      {/* Header / Toggle bar */}
      <div
        onClick={() => setIsExpanded(!isExpanded)}
        className="px-5 py-3.5 bg-slate-50 hover:bg-slate-100/80 transition flex items-center justify-between cursor-pointer border-b border-slate-200/60"
      >
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-emerald-600/10 text-emerald-700 flex items-center justify-center font-bold">
            <Sliders className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-bold text-slate-800 text-sm">Interactive Hardware Simulator Lab</h3>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-bold uppercase tracking-wider">
                Real-Time Testbed
              </span>
            </div>
            <p className="text-[11px] text-slate-500">
              Inject climate events & manipulate sensor voltages dynamically to verify control rules
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            className="p-1 rounded-lg text-slate-400 hover:text-slate-600 transition"
          >
            {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Expanded Control Sliders & Scenario Trigger Grid */}
      {isExpanded && (
        <div className="p-5 space-y-5 bg-gradient-to-b from-white to-slate-50/50">
          {/* Quick Scenario Buttons */}
          <div>
            <label className="text-xs font-bold text-slate-700 block mb-2">
              1. Simulated Agricultural Climate Scenarios
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
              <button
                onClick={() => setWeatherScenario('normal')}
                className={`p-2.5 rounded-xl border flex items-center gap-2 transition cursor-pointer font-semibold ${
                  weatherScenario === 'normal'
                    ? 'border-emerald-500 bg-emerald-50 text-emerald-800 shadow-xs'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                <Sun className="w-4 h-4 text-emerald-600" />
                <span>Normal Sunny</span>
              </button>

              <button
                onClick={() => setWeatherScenario('drought')}
                className={`p-2.5 rounded-xl border flex items-center gap-2 transition cursor-pointer font-semibold ${
                  weatherScenario === 'drought'
                    ? 'border-amber-500 bg-amber-50 text-amber-800 shadow-xs'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                <Flame className="w-4 h-4 text-amber-600" />
                <span>Drought / Heat</span>
              </button>

              <button
                onClick={() => setWeatherScenario('rainy')}
                className={`p-2.5 rounded-xl border flex items-center gap-2 transition cursor-pointer font-semibold ${
                  weatherScenario === 'rainy'
                    ? 'border-cyan-500 bg-cyan-50 text-cyan-800 shadow-xs'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                <CloudRain className="w-4 h-4 text-cyan-600" />
                <span>Monsoon Rain</span>
              </button>

              <button
                onClick={() => setWeatherScenario('heatwave')}
                className={`p-2.5 rounded-xl border flex items-center gap-2 transition cursor-pointer font-semibold ${
                  weatherScenario === 'heatwave'
                    ? 'border-rose-500 bg-rose-50 text-rose-800 shadow-xs'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                <Cloud className="w-4 h-4 text-rose-600" />
                <span>Heatwave Spike</span>
              </button>
            </div>
          </div>

          {/* Quick Rule Verification Triggers */}
          <div>
            <label className="text-xs font-bold text-slate-700 block mb-2">
              2. One-Click Rule Verification
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
              <button
                onClick={() => overrideSoilMoisture(settings.minMoistureThreshold - 8)}
                className="p-2.5 rounded-xl border border-rose-200 bg-rose-50/60 hover:bg-rose-100/80 text-rose-800 font-semibold flex items-center justify-center gap-2 transition cursor-pointer"
              >
                <Zap className="w-3.5 h-3.5 text-rose-600" />
                <span>Trigger Auto Pump Start (&lt; {settings.minMoistureThreshold}%)</span>
              </button>

              <button
                onClick={() => overrideSoilMoisture(settings.targetMoistureLevel + 2)}
                className="p-2.5 rounded-xl border border-emerald-200 bg-emerald-50/60 hover:bg-emerald-100/80 text-emerald-800 font-semibold flex items-center justify-center gap-2 transition cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
                <span>Trigger Target Satiation Cutoff (&gt; {settings.targetMoistureLevel}%)</span>
              </button>

              <button
                onClick={() => drainTank(2000)}
                className="p-2.5 rounded-xl border border-amber-200 bg-amber-50/60 hover:bg-amber-100/80 text-amber-800 font-semibold flex items-center justify-center gap-2 transition cursor-pointer"
              >
                <Cylinder className="w-3.5 h-3.5 text-amber-600" />
                <span>Trigger Dry-Run Tank Lockout (&lt; {settings.tankLowThresholdPercent}%)</span>
              </button>
            </div>
          </div>

          {/* Interactive Sliders Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2 border-t border-slate-200/60 text-xs">
            {/* Soil Moisture Slider */}
            <div className="bg-white p-3 rounded-xl border border-slate-200">
              <div className="flex justify-between items-center mb-1 font-semibold text-slate-700">
                <span>Soil Moisture</span>
                <span className="font-mono text-emerald-700 font-bold">{soilMoisture.toFixed(1)}%</span>
              </div>
              <input
                type="range"
                min="5"
                max="95"
                step="0.5"
                value={soilMoisture}
                onChange={(e) => overrideSoilMoisture(parseFloat(e.target.value))}
                className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-600"
              />
              <div className="text-[10px] text-slate-600 mt-1 flex justify-between">
                <span>Dry</span>
                <span>Optimal</span>
                <span>Wet</span>
              </div>
            </div>

            {/* Temperature Slider */}
            <div className="bg-white p-3 rounded-xl border border-slate-200">
              <div className="flex justify-between items-center mb-1 font-semibold text-slate-700">
                <span>Temperature</span>
                <span className="font-mono text-amber-700 font-bold">{temperature.toFixed(1)}°C</span>
              </div>
              <input
                type="range"
                min="15"
                max="45"
                step="0.5"
                value={temperature}
                onChange={(e) => overrideTemperature(parseFloat(e.target.value))}
                className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-amber-500"
              />
              <div className="text-[10px] text-slate-600 mt-1 flex justify-between">
                <span>15°C (Cool)</span>
                <span>30°C</span>
                <span>45°C (Extreme)</span>
              </div>
            </div>

            {/* Humidity Slider */}
            <div className="bg-white p-3 rounded-xl border border-slate-200">
              <div className="flex justify-between items-center mb-1 font-semibold text-slate-700">
                <span>Humidity</span>
                <span className="font-mono text-sky-700 font-bold">{humidity.toFixed(0)}%</span>
              </div>
              <input
                type="range"
                min="15"
                max="95"
                step="1"
                value={humidity}
                onChange={(e) => overrideHumidity(parseFloat(e.target.value))}
                className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-sky-500"
              />
              <div className="text-[10px] text-slate-600 mt-1 flex justify-between">
                <span>15% (Arid)</span>
                <span>55%</span>
                <span>95% (Humid)</span>
              </div>
            </div>

            {/* Tank Level Slider */}
            <div className="bg-white p-3 rounded-xl border border-slate-200">
              <div className="flex justify-between items-center mb-1 font-semibold text-slate-700">
                <span>Water Reservoir</span>
                <span className="font-mono text-sky-700 font-bold">{tankState.levelPercent}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                step="1"
                value={tankState.levelPercent}
                onChange={(e) => overrideTankLevel(parseInt(e.target.value))}
                className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-sky-600"
              />
              <div className="text-[10px] text-slate-600 mt-1 flex justify-between">
                <span>0% Empty</span>
                <span>Cutoff: {settings.tankLowThresholdPercent}%</span>
                <span>100% Full</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
