import React from 'react';
import { useIrrigation } from '../context/IrrigationContext';
import {
  Cylinder,
  PlusCircle,
  AlertTriangle,
  CheckCircle,
  ArrowDownUp,
  Droplets,
  MinusCircle,
} from 'lucide-react';

export const WaterTankVisual: React.FC = () => {
  const {
    tankState,
    refillTank,
    drainTank,
    overrideTankLevel,
    settings,
    pumpState,
  } = useIrrigation();

  const isLow = tankState.levelPercent <= settings.tankLowThresholdPercent;
  const isNearFull = tankState.levelPercent >= 90;

  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-200/80 hover:shadow-md transition relative flex flex-col justify-between">
      {/* Header */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-sky-500/10 text-sky-600 flex items-center justify-center font-semibold">
              <Droplets className="w-5 h-5 text-sky-600" />
            </div>
            <div>
              <h3 className="font-bold text-slate-800 text-base">Water Reservoir</h3>
              <p className="text-xs text-slate-500">Ultrasonic HC-SR04 Sensor</p>
            </div>
          </div>

          <div
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-xs font-semibold ${
              isLow
                ? 'text-rose-600 bg-rose-50 border-rose-200 animate-pulse'
                : 'text-sky-700 bg-sky-50 border-sky-200'
            }`}
          >
            {isLow ? <AlertTriangle className="w-4 h-4 text-rose-500" /> : <CheckCircle className="w-4 h-4 text-sky-600" />}
            <span>{isLow ? 'CRITICAL LOW' : 'Normal Supply'}</span>
          </div>
        </div>

        {/* Tank Visual + Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 items-center gap-4 py-2">
          {/* Animated Liquid Reservoir Container */}
          <div className="flex flex-col items-center">
            <div className="relative w-28 h-36 bg-slate-100 rounded-2xl border-4 border-slate-300 shadow-inner overflow-hidden flex flex-col justify-end p-1">
              {/* Measurement tick marks */}
              <div className="absolute right-1 top-2 bottom-2 flex flex-col justify-between text-[9px] font-mono text-slate-400 select-none z-20">
                <span>100%</span>
                <span>75%</span>
                <span>50%</span>
                <span className="text-rose-500 font-bold">{settings.tankLowThresholdPercent}%</span>
                <span>0%</span>
              </div>

              {/* Threshold danger line */}
              <div
                className="absolute left-0 right-0 border-b border-rose-500 border-dashed z-20"
                style={{ bottom: `${settings.tankLowThresholdPercent}%` }}
              />

              {/* Water Liquid Body */}
              <div
                className={`w-full rounded-b-xl transition-all duration-700 relative overflow-hidden ${
                  isLow
                    ? 'bg-gradient-to-t from-rose-500 to-rose-400'
                    : pumpState.isRunning
                    ? 'bg-gradient-to-t from-sky-600 to-cyan-400 animate-water-flow'
                    : 'bg-gradient-to-t from-sky-500 to-teal-400'
                }`}
                style={{ height: `${Math.max(4, Math.min(100, tankState.levelPercent))}%` }}
              >
                {/* Surface Wave Effect */}
                <div className="absolute top-0 left-0 right-0 h-2 bg-white/30 rounded-full blur-[1px]" />
              </div>
            </div>

            <div className="mt-2 text-center">
              <span className="font-extrabold text-2xl text-slate-900 tracking-tight">
                {tankState.levelPercent}
                <span className="text-base text-sky-600 font-bold">%</span>
              </span>
              <p className="text-[11px] text-slate-600 font-medium">Reservoir Head</p>
            </div>
          </div>

          {/* Details & Capacity */}
          <div className="space-y-3">
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/80">
              <div className="text-xs text-slate-500 mb-0.5">Usable Volume</div>
              <div className="font-mono text-xl font-bold text-slate-800">
                {tankState.currentLiters.toLocaleString()}
                <span className="text-xs font-normal text-slate-500 ml-1">
                  / {tankState.maxCapacityLiters.toLocaleString()} L
                </span>
              </div>
              <div className="text-[11px] text-slate-600 mt-1 flex items-center gap-1 font-medium">
                <span>Safety cutoff limit: </span>
                <span className="font-semibold text-rose-600">
                  {Math.round((settings.tankLowThresholdPercent / 100) * tankState.maxCapacityLiters)} L ({settings.tankLowThresholdPercent}%)
                </span>
              </div>
            </div>

            {/* Quick Action Buttons */}
            <div className="flex gap-2">
              <button
                onClick={() => refillTank(500)}
                disabled={isNearFull}
                className="flex-1 py-2 px-2.5 rounded-xl bg-sky-50 hover:bg-sky-100 text-sky-700 border border-sky-200 text-xs font-semibold flex items-center justify-center gap-1.5 transition cursor-pointer active:scale-95 disabled:opacity-50"
              >
                <PlusCircle className="w-3.5 h-3.5" />
                <span>+500L Refill</span>
              </button>

              <button
                onClick={() => drainTank(600)}
                className="py-2 px-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-semibold flex items-center justify-center gap-1 transition cursor-pointer active:scale-95"
                title="Drain tank to test dry-run safety lockout"
              >
                <MinusCircle className="w-3.5 h-3.5" />
                <span>Drain</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Tank Level Slider for Demonstrations */}
      <div className="mt-3 pt-3 border-t border-slate-100">
        <div className="flex items-center justify-between text-xs mb-1.5">
          <label htmlFor="tank-slider" className="font-semibold text-slate-700 flex items-center gap-1.5 cursor-pointer">
            <ArrowDownUp className="w-3.5 h-3.5 text-sky-600" />
            <span>Interactive Simulator: Drag Tank Level</span>
          </label>
          <span className="font-mono text-xs font-bold text-sky-700 bg-sky-50 px-2 py-0.5 rounded border border-sky-200">
            {tankState.levelPercent}%
          </span>
        </div>
        <input
          id="tank-slider"
          type="range"
          min="0"
          max="100"
          step="1"
          value={tankState.levelPercent}
          onChange={(e) => overrideTankLevel(parseInt(e.target.value))}
          className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-sky-600"
        />
        <div className="flex justify-between text-[10px] text-slate-600 mt-1">
          <span className="text-rose-600 font-medium">Empty (0%)</span>
          <span className="text-amber-600 font-medium">Safety Trigger ({settings.tankLowThresholdPercent}%)</span>
          <span className="text-sky-600 font-medium">Full (100%)</span>
        </div>
      </div>
    </div>
  );
};
