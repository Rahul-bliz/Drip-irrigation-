import React from 'react';
import { useIrrigation } from '../context/IrrigationContext';
import {
  TrendingDown,
  Sparkles,
  TreePine,
  Zap,
  Award,
  Layers,
} from 'lucide-react';

export const WaterConservationCard: React.FC = () => {
  const {
    waterSavedTodayLiters,
    totalWaterUsedTodayLiters,
    pumpState,
  } = useIrrigation();

  // Water savings percentage compared to conventional flood irrigation (typically 55-65% savings)
  const conventionalWaterLiters = +(
    totalWaterUsedTodayLiters + waterSavedTodayLiters
  ).toFixed(1);

  const savingsPercentage = conventionalWaterLiters > 0
    ? Math.round((waterSavedTodayLiters / conventionalWaterLiters) * 100)
    : 58;

  // Approximate carbon & electrical energy reduction
  // Standard agricultural pump uses ~0.0015 kWh per Liter pumped at head pressure
  const energySavedKwh = +(waterSavedTodayLiters * 0.0015).toFixed(2);
  const costSavedDollars = +(energySavedKwh * 0.16 + (waterSavedTodayLiters * 0.002)).toFixed(2);

  return (
    <div className="bg-gradient-to-br from-emerald-900 via-teal-900 to-slate-900 text-white rounded-2xl p-5 shadow-sm border border-emerald-800/60 relative overflow-hidden flex flex-col justify-between">
      {/* Background Decorative Rings */}
      <div className="absolute -right-10 -bottom-10 w-44 h-44 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none" />

      <div>
        {/* Header */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 flex items-center justify-center font-semibold">
              <TrendingDown className="w-5 h-5 text-emerald-400" />
            </div>
            <div>
              <h3 className="font-bold text-white text-base">Conservation Analytics</h3>
              <p className="text-xs text-emerald-300/80">Precision Drip vs. Flood Irrigation</p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-xs font-semibold">
            <Award className="w-3.5 h-3.5 text-emerald-400" />
            <span>{savingsPercentage}% Conserved</span>
          </div>
        </div>

        {/* Primary Savings Counter */}
        <div className="my-2 p-3.5 rounded-xl bg-emerald-950/50 border border-emerald-700/40 backdrop-blur-xs">
          <div className="text-xs text-emerald-300 font-medium mb-1">Total Freshwater Conserved Today</div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-mono">
              {waterSavedTodayLiters.toLocaleString()}
            </span>
            <span className="text-emerald-400 font-bold text-lg">Liters</span>
          </div>

          {/* Visual Bar Comparison */}
          <div className="mt-3 space-y-1.5 text-xs">
            <div className="flex justify-between text-slate-300 text-[11px]">
              <span>Smart Drip: {totalWaterUsedTodayLiters} L</span>
              <span className="text-rose-300">Conventional Flood: {conventionalWaterLiters} L</span>
            </div>
            <div className="w-full h-2.5 bg-slate-800 rounded-full overflow-hidden flex">
              <div
                className="bg-emerald-400 h-full transition-all duration-500"
                style={{
                  width: `${conventionalWaterLiters > 0 ? (totalWaterUsedTodayLiters / conventionalWaterLiters) * 100 : 40}%`,
                }}
                title="Smart Irrigation Usage"
              />
              <div
                className="bg-rose-500/40 h-full transition-all duration-500"
                style={{
                  width: `${conventionalWaterLiters > 0 ? (waterSavedTodayLiters / conventionalWaterLiters) * 100 : 60}%`,
                }}
                title="Wasted water prevented"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Ecological & Economic Impact Grid */}
      <div className="grid grid-cols-2 gap-2 mt-3 pt-3 border-t border-emerald-800/60 text-xs">
        <div className="flex items-center gap-2 p-2 rounded-lg bg-emerald-950/40 border border-emerald-800/40">
          <TreePine className="w-4 h-4 text-emerald-400 shrink-0" />
          <div>
            <div className="font-bold text-white">{(waterSavedTodayLiters / 12).toFixed(0)} Plants</div>
            <div className="text-[10px] text-emerald-300/70">Daily water quota saved</div>
          </div>
        </div>

        <div className="flex items-center gap-2 p-2 rounded-lg bg-emerald-950/40 border border-emerald-800/40">
          <Zap className="w-4 h-4 text-amber-400 shrink-0" />
          <div>
            <div className="font-bold text-white">{energySavedKwh} kWh</div>
            <div className="text-[10px] text-emerald-300/70">Pumping energy spared</div>
          </div>
        </div>
      </div>
    </div>
  );
};
