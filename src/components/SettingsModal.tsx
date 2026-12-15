import React, { useState, useEffect } from 'react';
import { useIrrigation } from '../context/IrrigationContext';
import {
  Settings,
  X,
  Save,
  Volume2,
  VolumeX,
  ShieldAlert,
  Droplet,
  CloudRain,
  RotateCcw,
} from 'lucide-react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export const SettingsModal: React.FC<Props> = ({ isOpen, onClose }) => {
  const { settings, updateSettings, selectedCrop } = useIrrigation();

  const [minMoisture, setMinMoisture] = useState(settings.minMoistureThreshold);
  const [targetMoisture, setTargetMoisture] = useState(settings.targetMoistureLevel);
  const [tankLowLimit, setTankLowLimit] = useState(settings.tankLowThresholdPercent);
  const [pumpFlow, setPumpFlow] = useState(settings.pumpMaxFlowLpm);
  const [soundAlerts, setSoundAlerts] = useState(settings.soundAlerts);
  const [rainBypass, setRainBypass] = useState(settings.rainSensorBypass);

  useEffect(() => {
    if (isOpen) {
      setMinMoisture(settings.minMoistureThreshold);
      setTargetMoisture(settings.targetMoistureLevel);
      setTankLowLimit(settings.tankLowThresholdPercent);
      setPumpFlow(settings.pumpMaxFlowLpm);
      setSoundAlerts(settings.soundAlerts);
      setRainBypass(settings.rainSensorBypass);
    }
  }, [isOpen, settings]);

  if (!isOpen) return null;

  const handleSave = () => {
    updateSettings({
      minMoistureThreshold: minMoisture,
      targetMoistureLevel: targetMoisture,
      tankLowThresholdPercent: tankLowLimit,
      pumpMaxFlowLpm: pumpFlow,
      soundAlerts,
      rainSensorBypass: rainBypass,
    });
    onClose();
  };

  const handleResetCropDefaults = () => {
    setMinMoisture(selectedCrop.minMoisture);
    setTargetMoisture(selectedCrop.targetMoisture);
    setTankLowLimit(12);
    setPumpFlow(18.5);
    setSoundAlerts(true);
    setRainBypass(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in">
      <div className="bg-white rounded-2xl max-w-lg w-full shadow-2xl border border-slate-200 overflow-hidden flex flex-col">
        {/* Header */}
        <div className="px-6 py-4 bg-emerald-950 text-white flex items-center justify-between border-b border-emerald-800">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
              <Settings className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white">Irrigation Control Parameters</h2>
              <p className="text-xs text-emerald-300/80">Configure sensor trip points & safety interlocks</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-emerald-900/50 transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Form */}
        <div className="p-6 space-y-5 overflow-y-auto max-h-[75vh]">
          {/* Threshold Section */}
          <div className="space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
              <Droplet className="w-3.5 h-3.5 text-emerald-600" />
              Soil Moisture Trip-Points
            </h3>

            {/* Min Threshold Slider */}
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="font-semibold text-slate-700">Pump Start Threshold (Dry Trigger)</span>
                <span className="font-mono font-bold text-rose-600">{minMoisture}%</span>
              </div>
              <input
                type="range"
                min="20"
                max="60"
                value={minMoisture}
                onChange={(e) => {
                  const val = parseInt(e.target.value);
                  setMinMoisture(val);
                  if (val >= targetMoisture) setTargetMoisture(val + 10);
                }}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-rose-500"
              />
              <p className="text-[11px] text-slate-500 mt-1">
                Automatic pump energizes whenever capacitive sensor reads below this value.
              </p>
            </div>

            {/* Target Moisture Slider */}
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="font-semibold text-slate-700">Pump Stop Threshold (Target Saturation)</span>
                <span className="font-mono font-bold text-emerald-700">{targetMoisture}%</span>
              </div>
              <input
                type="range"
                min="50"
                max="90"
                value={targetMoisture}
                onChange={(e) => {
                  const val = parseInt(e.target.value);
                  if (val > minMoisture) setTargetMoisture(val);
                }}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-600"
              />
              <p className="text-[11px] text-slate-500 mt-1">
                Automatic pump de-energizes once soil reaches this optimal volumetric content.
              </p>
            </div>
          </div>

          <hr className="border-slate-100" />

          {/* Safety Section */}
          <div className="space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
              <ShieldAlert className="w-3.5 h-3.5 text-amber-500" />
              Hardware Safety & Reservoir Limits
            </h3>

            {/* Tank Low Level Cutoff */}
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="font-semibold text-slate-700">Tank Low-Water Cutoff Limit</span>
                <span className="font-mono font-bold text-amber-700">{tankLowLimit}%</span>
              </div>
              <input
                type="range"
                min="5"
                max="30"
                value={tankLowLimit}
                onChange={(e) => setTankLowLimit(parseInt(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-amber-500"
              />
              <p className="text-[11px] text-slate-500 mt-1">
                Prevents impeller cavitation and motor overheating when water drops dangerously low.
              </p>
            </div>

            {/* Pump Flow Rate */}
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="font-semibold text-slate-700">Nominal Pump Flow Rate</span>
                <span className="font-mono font-bold text-slate-800">{pumpFlow} L/min</span>
              </div>
              <input
                type="range"
                min="5"
                max="35"
                step="0.5"
                value={pumpFlow}
                onChange={(e) => setPumpFlow(parseFloat(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-600"
              />
            </div>
          </div>

          <hr className="border-slate-100" />

          {/* System Toggles */}
          <div className="space-y-3">
            <label className="flex items-center justify-between p-3 rounded-xl border border-slate-200 hover:bg-slate-50 cursor-pointer transition">
              <div className="flex items-center gap-2.5">
                {soundAlerts ? <Volume2 className="w-4 h-4 text-emerald-600" /> : <VolumeX className="w-4 h-4 text-slate-400" />}
                <div>
                  <div className="text-xs font-bold text-slate-800">Synthesized Audio Feedback</div>
                  <div className="text-[11px] text-slate-500">Play pleasant alert chimes on pump state transitions</div>
                </div>
              </div>
              <input
                type="checkbox"
                checked={soundAlerts}
                onChange={(e) => setSoundAlerts(e.target.checked)}
                className="w-4 h-4 accent-emerald-600 rounded cursor-pointer"
              />
            </label>

            <label className="flex items-center justify-between p-3 rounded-xl border border-slate-200 hover:bg-slate-50 cursor-pointer transition">
              <div className="flex items-center gap-2.5">
                <CloudRain className="w-4 h-4 text-cyan-600" />
                <div>
                  <div className="text-xs font-bold text-slate-800">Rain Sensor Inhibit Bypass</div>
                  <div className="text-[11px] text-slate-500">Ignore external rainfall detections during controlled tests</div>
                </div>
              </div>
              <input
                type="checkbox"
                checked={rainBypass}
                onChange={(e) => setRainBypass(e.target.checked)}
                className="w-4 h-4 accent-emerald-600 rounded cursor-pointer"
              />
            </label>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex justify-between items-center">
          <button
            onClick={handleResetCropDefaults}
            className="flex items-center gap-1.5 text-xs text-slate-600 hover:text-slate-900 font-medium cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset to Crop Defaults</span>
          </button>

          <div className="flex gap-2">
            <button
              onClick={onClose}
              className="px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-700 rounded-xl font-semibold text-xs transition cursor-pointer"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              className="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold text-xs flex items-center gap-1.5 shadow-sm transition cursor-pointer"
            >
              <Save className="w-3.5 h-3.5" />
              <span>Apply Changes</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
