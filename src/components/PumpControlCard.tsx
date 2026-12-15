import React from 'react';
import { useIrrigation } from '../context/IrrigationContext';
import {
  RotateCw,
  Power,
  SlidersHorizontal,
  Gauge,
  Zap,
  Timer,
  AlertCircle,
  ShieldCheck,
} from 'lucide-react';

export const PumpControlCard: React.FC = () => {
  const {
    pumpState,
    togglePumpManual,
    setSystemMode,
    tankState,
    settings,
  } = useIrrigation();

  const isLowWater = tankState.levelPercent <= settings.tankLowThresholdPercent;

  // Format seconds to mm:ss
  const formatTimer = (totalSeconds: number) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div
      className={`rounded-2xl p-5 shadow-sm border transition-all duration-300 relative overflow-hidden flex flex-col justify-between ${
        pumpState.isRunning
          ? 'bg-gradient-to-br from-emerald-500/5 via-white to-teal-500/10 border-emerald-300 shadow-emerald-500/10'
          : 'bg-white border-slate-200/80 hover:shadow-md'
      }`}
    >
      {/* Top Header: Title & Auto/Manual Mode Switcher */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2.5">
            <div
              className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${
                pumpState.isRunning
                  ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/30 ring-4 ring-emerald-100'
                  : 'bg-slate-100 text-slate-500'
              }`}
            >
              <RotateCw
                className={`w-5 h-5 ${pumpState.isRunning ? 'animate-spin' : ''}`}
                style={{ animationDuration: '1.2s' }}
              />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-slate-800 text-base">Water Pump</h3>
                <span
                  className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                    pumpState.isRunning
                      ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                      : 'bg-slate-100 text-slate-600 border border-slate-200'
                  }`}
                >
                  {pumpState.isRunning ? 'RUNNING' : 'STANDBY'}
                </span>
              </div>
              <p className="text-xs text-slate-500">12V DC Relay Submersible</p>
            </div>
          </div>

          {/* Mode Pill Toggle (AUTO vs MANUAL) */}
          <div className="inline-flex bg-slate-100 p-1 rounded-xl border border-slate-200 text-xs">
            <button
              onClick={() => setSystemMode('auto')}
              className={`px-3 py-1 rounded-lg font-semibold transition cursor-pointer ${
                pumpState.mode === 'auto'
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Auto
            </button>
            <button
              onClick={() => setSystemMode('manual')}
              className={`px-3 py-1 rounded-lg font-semibold transition cursor-pointer ${
                pumpState.mode === 'manual'
                  ? 'bg-amber-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Manual
            </button>
          </div>
        </div>

        {/* Pump State Banner */}
        {pumpState.isRunning ? (
          <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-300/60 mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-600"></span>
              </span>
              <div>
                <p className="text-xs font-bold text-emerald-950">Dispensing Water to Field</p>
                <p className="text-[11px] text-emerald-700 truncate max-w-[220px]">
                  {pumpState.autoTriggerReason || 'Actively regulating rhizosphere moisture'}
                </p>
              </div>
            </div>
            <div className="text-right">
              <span className="font-mono text-sm font-bold text-emerald-800">
                {formatTimer(pumpState.activeSeconds)}
              </span>
              <p className="text-[10px] text-emerald-600 uppercase font-semibold">Active Run</p>
            </div>
          </div>
        ) : (
          <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 mb-4 flex items-center justify-between text-xs">
            <div className="flex items-center gap-2 text-slate-600">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>
                {pumpState.mode === 'auto'
                  ? `Standby (Auto starts if < ${settings.minMoistureThreshold}%)`
                  : 'Standby (Manual control enabled)'}
              </span>
            </div>
            <span className="text-[11px] text-slate-600 font-mono">00:00</span>
          </div>
        )}

        {/* Metrics Grid */}
        <div className="grid grid-cols-3 gap-2 py-1 mb-4 text-center">
          <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100">
            <div className="flex items-center justify-center text-slate-400 mb-1">
              <Gauge className="w-4 h-4" />
            </div>
            <div className="font-mono text-sm font-bold text-slate-800">
              {pumpState.isRunning ? pumpState.flowRateLpm.toFixed(1) : '0.0'}
              <span className="text-[10px] font-normal text-slate-500 ml-0.5">L/m</span>
            </div>
            <p className="text-[10px] text-slate-600 font-medium mt-0.5">Flow Rate</p>
          </div>

          <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100">
            <div className="flex items-center justify-center text-slate-400 mb-1">
              <Zap className="w-4 h-4" />
            </div>
            <div className="font-mono text-sm font-bold text-slate-800">
              {pumpState.isRunning ? pumpState.powerWatts : '0'}
              <span className="text-[10px] font-normal text-slate-500 ml-0.5">W</span>
            </div>
            <p className="text-[10px] text-slate-600 font-medium mt-0.5">Power</p>
          </div>

          <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100">
            <div className="flex items-center justify-center text-slate-400 mb-1">
              <Timer className="w-4 h-4" />
            </div>
            <div className="font-mono text-sm font-bold text-slate-800">
              {pumpState.totalLitersDispensed.toFixed(1)}
              <span className="text-[10px] font-normal text-slate-500 ml-0.5">L</span>
            </div>
            <p className="text-[10px] text-slate-600 font-medium mt-0.5">Dispensed</p>
          </div>
        </div>
      </div>

      {/* Primary Action Button */}
      <div className="space-y-2">
        <button
          onClick={togglePumpManual}
          disabled={!pumpState.isRunning && isLowWater}
          className={`w-full py-2.5 px-4 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all shadow-sm cursor-pointer active:scale-[0.98] ${
            pumpState.isRunning
              ? 'bg-rose-600 hover:bg-rose-700 text-white shadow-rose-500/20 ring-2 ring-rose-200'
              : isLowWater
              ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
              : 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-emerald-600/20 ring-2 ring-emerald-200'
          }`}
        >
          <Power className="w-4 h-4" />
          <span>
            {pumpState.isRunning
              ? 'Stop Pump Manually'
              : pumpState.mode === 'auto'
              ? 'Force Manual Pump Start'
              : 'Start Pump (Manual)'}
          </span>
        </button>

        {isLowWater && (
          <p className="text-[11px] text-rose-600 flex items-center justify-center gap-1 font-semibold">
            <AlertCircle className="w-3.5 h-3.5" />
            Dry-run protection: Tank level below safety limit ({settings.tankLowThresholdPercent}%)
          </p>
        )}
      </div>
    </div>
  );
};
