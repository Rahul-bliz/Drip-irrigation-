import React from 'react';
import { useIrrigation } from '../context/IrrigationContext';
import { Droplet, AlertTriangle, CheckCircle2, Waves, ArrowDownUp, Info } from 'lucide-react';

export const SoilMoistureGauge: React.FC = () => {
  const {
    soilMoisture,
    settings,
    selectedCrop,
    pumpState,
    overrideSoilMoisture,
  } = useIrrigation();

  // Status computation
  let statusColor = 'text-emerald-600 bg-emerald-50 border-emerald-200';
  let statusText = 'Optimal Moisture';
  let statusIcon = <CheckCircle2 className="w-4 h-4 text-emerald-500" />;

  if (soilMoisture < settings.minMoistureThreshold) {
    statusColor = 'text-rose-600 bg-rose-50 border-rose-200 animate-pulse';
    statusText = 'Deficit: Irrigation Required';
    statusIcon = <AlertTriangle className="w-4 h-4 text-rose-500" />;
  } else if (soilMoisture > settings.targetMoistureLevel + 8) {
    statusColor = 'text-sky-600 bg-sky-50 border-sky-200';
    statusText = 'Super-Saturated / Saturated';
    statusIcon = <Waves className="w-4 h-4 text-sky-500" />;
  } else if (soilMoisture < settings.minMoistureThreshold + 5) {
    statusColor = 'text-amber-600 bg-amber-50 border-amber-200';
    statusText = 'Approaching Dry Threshold';
    statusIcon = <AlertTriangle className="w-4 h-4 text-amber-500" />;
  }

  // Calculate arc stroke values for SVG gauge
  const radius = 68;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (soilMoisture / 100) * circumference;

  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-200/80 hover:shadow-md transition relative overflow-hidden flex flex-col justify-between">
      {/* Background ambient glow when pump is watering */}
      {pumpState.isRunning && (
        <div className="absolute top-0 right-0 w-36 h-36 bg-emerald-100/60 rounded-full blur-2xl pointer-events-none" />
      )}

      {/* Card Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-600 flex items-center justify-center font-semibold">
            <Droplet className="w-5 h-5 fill-emerald-500 text-emerald-600" />
          </div>
          <div>
            <h3 className="font-bold text-slate-800 text-base">Soil Moisture</h3>
            <p className="text-xs text-slate-500">Capacitive Sensor v1.2</p>
          </div>
        </div>

        <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-xs font-semibold ${statusColor}`}>
          {statusIcon}
          <span>{statusText}</span>
        </div>
      </div>

      {/* Main Visual: Circular Meter + Soil Profile */}
      <div className="grid grid-cols-1 sm:grid-cols-2 items-center gap-4 py-2">
        {/* SVG Circular Dial */}
        <div className="relative flex flex-col items-center justify-center">
          <svg className="w-40 h-40 transform -rotate-90">
            {/* Background Track */}
            <circle
              cx="80"
              cy="80"
              r={radius}
              stroke="#e2e8f0"
              strokeWidth="12"
              fill="transparent"
              strokeLinecap="round"
            />
            {/* Moisture Fill Track */}
            <circle
              cx="80"
              cy="80"
              r={radius}
              stroke={
                soilMoisture < settings.minMoistureThreshold
                  ? '#f43f5e'
                  : soilMoisture >= settings.targetMoistureLevel
                  ? '#059669'
                  : '#10b981'
              }
              strokeWidth="12"
              fill="transparent"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
              className="transition-all duration-500 ease-out"
            />
          </svg>

          {/* Centered Moisture Value */}
          <div className="absolute flex flex-col items-center justify-center text-center">
            <span className="text-4xl font-extrabold tracking-tight text-slate-900">
              {soilMoisture.toFixed(0)}
              <span className="text-xl text-emerald-600 font-bold">%</span>
            </span>
            <span className="text-[11px] uppercase tracking-wider text-slate-600 font-semibold mt-0.5">
              Volumetric Water
            </span>
          </div>
        </div>

        {/* Soil Profile & Threshold Reference */}
        <div className="space-y-3">
          {/* Soil Stratum Visual */}
          <div className="rounded-xl border border-slate-200 overflow-hidden bg-slate-50 p-3 text-xs">
            <div className="flex items-center justify-between text-slate-600 mb-1 font-medium">
              <span>Root Zone Depth</span>
              <span className="font-semibold text-slate-800">{selectedCrop.rootDepthCm} cm</span>
            </div>
            {/* Visual soil bar */}
            <div className="w-full h-3 bg-amber-100 rounded-full overflow-hidden flex relative">
              <div
                className={`h-full transition-all duration-500 ${
                  soilMoisture < settings.minMoistureThreshold
                    ? 'bg-rose-500'
                    : 'bg-emerald-500'
                }`}
                style={{ width: `${Math.min(100, soilMoisture)}%` }}
              />
              {/* Target range marker */}
              <div
                className="absolute top-0 bottom-0 border-r-2 border-slate-800 border-dashed z-10"
                style={{ left: `${settings.minMoistureThreshold}%` }}
                title={`Pump Trigger: ${settings.minMoistureThreshold}%`}
              />
              <div
                className="absolute top-0 bottom-0 border-r-2 border-emerald-900 z-10"
                style={{ left: `${settings.targetMoistureLevel}%` }}
                title={`Pump Target: ${settings.targetMoistureLevel}%`}
              />
            </div>

            <div className="flex justify-between items-center text-[10px] text-slate-500 mt-1">
              <span>0% (Wilting)</span>
              <span className="text-rose-600 font-semibold">Min: {settings.minMoistureThreshold}%</span>
              <span className="text-emerald-700 font-semibold">Target: {settings.targetMoistureLevel}%</span>
              <span>100%</span>
            </div>
          </div>

          {/* Trigger Info box */}
          <div className="p-2.5 rounded-lg bg-emerald-50/70 border border-emerald-100 text-xs text-slate-700 flex items-start gap-2">
            <Info className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
            <div>
              <span className="font-semibold text-emerald-900">Control Rule: </span>
              Pump activates when moisture drops below{' '}
              <strong className="text-rose-600 font-bold">{settings.minMoistureThreshold}%</strong> and shuts off when reaching{' '}
              <strong className="text-emerald-700 font-bold">{settings.targetMoistureLevel}%</strong>.
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Simulation Slider */}
      <div className="mt-3 pt-3 border-t border-slate-100">
        <div className="flex items-center justify-between text-xs mb-1.5">
          <label htmlFor="moisture-slider" className="font-semibold text-slate-700 flex items-center gap-1.5 cursor-pointer">
            <ArrowDownUp className="w-3.5 h-3.5 text-emerald-600" />
            <span>Interactive Simulator: Drag Moisture Value</span>
          </label>
          <span className="font-mono text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
            {soilMoisture.toFixed(1)}%
          </span>
        </div>
        <input
          id="moisture-slider"
          type="range"
          min="10"
          max="95"
          step="0.5"
          value={soilMoisture}
          onChange={(e) => overrideSoilMoisture(parseFloat(e.target.value))}
          className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-600"
        />
        <div className="flex justify-between text-[10px] text-slate-600 mt-1">
          <span>Dry (10%)</span>
          <span className="text-rose-600 font-medium">← Pump Auto ON point</span>
          <span className="text-emerald-600 font-medium">Pump Auto OFF point →</span>
          <span>Wet (95%)</span>
        </div>
      </div>
    </div>
  );
};
