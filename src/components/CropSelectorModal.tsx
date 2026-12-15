import React from 'react';
import { useIrrigation } from '../context/IrrigationContext';
import { CROPS_CATALOG } from '../data/crops';
import { CropProfile } from '../types/irrigation';
import {
  Sprout,
  X,
  Check,
  Droplet,
  ArrowRight,
  Sparkles,
  Info,
} from 'lucide-react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export const CropSelectorModal: React.FC<Props> = ({ isOpen, onClose }) => {
  const { selectedCrop, applyCropThresholds } = useIrrigation();

  if (!isOpen) return null;

  const handleSelect = (crop: CropProfile) => {
    applyCropThresholds(crop);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in">
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 bg-emerald-950 text-white flex items-center justify-between border-b border-emerald-800">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
              <Sprout className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white">Select Target Crop Profile</h2>
              <p className="text-xs text-emerald-300/80">
                Pre-configured agronomic moisture thresholds & root zone requirements
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-emerald-900/50 transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Crops Grid */}
        <div className="p-6 overflow-y-auto space-y-3 flex-1">
          <div className="text-xs text-slate-500 mb-2 flex items-center gap-1.5">
            <Info className="w-4 h-4 text-emerald-600" />
            Selecting a crop automatically adjusts the system's autonomous pump start and stop thresholds.
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {CROPS_CATALOG.map((crop) => {
              const isSelected = selectedCrop.id === crop.id;
              return (
                <div
                  key={crop.id}
                  onClick={() => handleSelect(crop)}
                  className={`p-4 rounded-xl border transition-all cursor-pointer relative flex flex-col justify-between ${
                    isSelected
                      ? 'border-emerald-500 bg-emerald-50/70 ring-2 ring-emerald-500/30 shadow-xs'
                      : 'border-slate-200 bg-white hover:border-emerald-300 hover:bg-slate-50/70'
                  }`}
                >
                  {/* Top Bar of Card */}
                  <div>
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <div>
                        <div className="flex items-center gap-1.5">
                          <span className="font-bold text-sm text-slate-900">{crop.name}</span>
                        </div>
                        <span className="inline-block mt-0.5 text-[10px] font-semibold uppercase px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
                          {crop.category} • {crop.growthStage}
                        </span>
                      </div>
                      {isSelected && (
                        <div className="w-5 h-5 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0">
                          <Check className="w-3 h-3 stroke-[3]" />
                        </div>
                      )}
                    </div>

                    <p className="text-xs text-slate-600 mb-3 line-clamp-2">{crop.description}</p>
                  </div>

                  {/* Threshold Indicators */}
                  <div className="pt-2 border-t border-slate-100/80">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-slate-500">Auto Trigger:</span>
                      <span className="font-bold text-rose-600">&lt; {crop.minMoisture}%</span>
                    </div>
                    <div className="flex items-center justify-between text-xs mt-0.5">
                      <span className="text-slate-500">Target Moisture:</span>
                      <span className="font-bold text-emerald-700">{crop.targetMoisture}%</span>
                    </div>
                    <div className="flex items-center justify-between text-xs mt-0.5 text-slate-500">
                      <span>Water demand:</span>
                      <span className="font-semibold text-slate-700">{crop.waterConsumptionLitersPerDay} L/plant/day</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-3.5 bg-slate-50 border-t border-slate-200 flex justify-between items-center text-xs">
          <span className="text-slate-500">
            Current active: <strong className="text-slate-800">{selectedCrop.name}</strong>
          </span>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-700 rounded-xl font-semibold transition cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
