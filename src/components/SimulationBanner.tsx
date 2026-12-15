import React from 'react';
import { useIrrigation } from '../context/IrrigationContext';
import {
  Play,
  Pause,
  RotateCcw,
  Bell,
  Settings,
  Sprout,
} from 'lucide-react';

interface Props {
  onOpenCropSelector: () => void;
  onOpenAlerts: () => void;
  onOpenSettings: () => void;
}

export const SimulationBanner: React.FC<Props> = ({
  onOpenCropSelector,
  onOpenAlerts,
  onOpenSettings,
}) => {
  const {
    isSimulationActive,
    setIsSimulationActive,
    simulationSpeed,
    setSimulationSpeed,
    resetSimulationDefaults,
    selectedCrop,
    settings,
    alerts,
  } = useIrrigation();

  const unreadAlerts = alerts.filter((a) => !a.read).length;

  return (
    <div className="bg-slate-900 text-white rounded-2xl p-4 sm:px-6 border border-slate-800 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
      {/* Left: Required Simulation Mode Notice + Active Crop Summary */}
      <div className="space-y-1">
        <div className="text-xs font-semibold text-emerald-400 tracking-wide">
          Simulation Mode – No Physical Hardware Connected
        </div>
        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-300">
          <span>Active Crop: <strong className="text-white">{selectedCrop.name.split(' (')[0]}</strong></span>
          <span aria-hidden="true" className="text-slate-600">·</span>
          <span className="font-mono tabular-nums">
            Auto ON &lt; {settings.minMoistureThreshold}% / OFF ≥ {settings.targetMoistureLevel}%
          </span>
        </div>
      </div>

      {/* Right: Playback Speed & Workspace Tools */}
      <div className="flex flex-wrap items-center gap-2.5">
        {/* Crop Selector Button */}
        <button
          type="button"
          onClick={onOpenCropSelector}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-medium text-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          <Sprout className="w-3.5 h-3.5 text-emerald-400" />
          <span>Crop Profile</span>
        </button>

        {/* Playback Speed Segmented Control */}
        <div className="inline-flex items-center bg-slate-800 rounded-lg p-1 border border-slate-700 text-xs">
          <button
            type="button"
            onClick={() => setIsSimulationActive(!isSimulationActive)}
            className="px-2 py-1 rounded-md text-emerald-400 hover:bg-slate-700 transition-colors cursor-pointer flex items-center gap-1 whitespace-nowrap shrink-0"
            title={isSimulationActive ? 'Pause Simulation' : 'Resume Simulation'}
          >
            {isSimulationActive ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{isSimulationActive ? 'Running' : 'Paused'}</span>
          </button>

          {[1, 2, 5].map((spd) => (
            <button
              key={spd}
              type="button"
              onClick={() => setSimulationSpeed(spd)}
              className={`px-2 py-1 rounded-md text-xs font-mono font-semibold transition-colors cursor-pointer ${
                simulationSpeed === spd
                  ? 'bg-emerald-600 text-white'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              {spd}x
            </button>
          ))}
        </div>

        {/* Alerts Drawer Trigger */}
        <button
          type="button"
          onClick={onOpenAlerts}
          className="relative inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-medium text-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
          title="Open system alerts"
        >
          <Bell className="w-3.5 h-3.5 text-slate-300" />
          <span>Alerts</span>
          {unreadAlerts > 0 && (
            <span className="font-mono text-[11px] font-bold text-rose-400 tabular-nums">
              ({unreadAlerts})
            </span>
          )}
        </button>

        {/* Settings Modal Trigger */}
        <button
          type="button"
          onClick={onOpenSettings}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-medium text-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
          title="Configure thresholds and safety limits"
        >
          <Settings className="w-3.5 h-3.5 text-slate-300" />
          <span>Settings</span>
        </button>

        {/* Reset Simulation */}
        <button
          type="button"
          onClick={resetSimulationDefaults}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-medium text-slate-300 hover:text-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
          title="Reset simulation to default sensor state"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset</span>
        </button>
      </div>
    </div>
  );
};
