import React, { useState } from 'react';
import { CROPS_CATALOG } from '../data/crops';
import { useIrrigation } from '../context/IrrigationContext';
import { CropProfile } from '../types/irrigation';
import { Check, ArrowUpRight } from 'lucide-react';

const CATEGORIES = ['All', 'Vegetable', 'Grain', 'Cash Crop', 'Fruit', 'Tuber'] as const;

export const CropCatalogSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<(typeof CATEGORIES)[number]>('All');
  const { selectedCrop, applyCropThresholds } = useIrrigation();

  const filteredCrops =
    selectedCategory === 'All'
      ? CROPS_CATALOG
      : CROPS_CATALOG.filter((crop) => crop.category === selectedCategory);

  const handleActivateCrop = (crop: CropProfile) => {
    applyCropThresholds(crop);
    const el = document.getElementById('simulator');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="crops" className="bg-white py-16 lg:py-20 border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header + Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <div className="text-xs font-semibold text-emerald-700 tracking-wide mb-2">
              Agronomic Presets
            </div>
            <h2
              className="font-display font-bold text-slate-900 tracking-tight text-2xl sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Crop-specific moisture thresholds ready to deploy
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-3 leading-relaxed">
              Every crop absorbs water at a different depth and transpiration rate. Select any profile below to synchronize its trigger points directly with the live irrigation simulator.
            </p>
          </div>

          {/* Interactive Category Filter Buttons */}
          <div
            role="tablist"
            aria-label="Filter crops by category"
            className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-xl border border-slate-200 self-start"
          >
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={selectedCategory === category}
                onClick={() => setSelectedCategory(category)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  selectedCategory === category
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Crop Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {filteredCrops.map((crop) => {
            const isActive = selectedCrop.id === crop.id;
            return (
              <article
                key={crop.id}
                className={`rounded-2xl p-5 border transition-colors flex flex-col justify-between ${
                  isActive
                    ? 'bg-emerald-50/50 border-emerald-500'
                    : 'bg-white border-slate-200 hover:border-slate-300'
                }`}
              >
                <div>
                  <div className="text-xs text-slate-500 flex items-center gap-1.5 mb-2">
                    <span>{crop.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{crop.growthStage}</span>
                  </div>

                  <h3 className="font-display text-base font-bold text-slate-900 leading-snug">
                    {crop.name}
                  </h3>

                  <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                    {crop.description}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-200/80 space-y-3">
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div>
                      <span className="text-slate-500 block">Trigger ON</span>
                      <span className="font-mono font-bold text-rose-700 tabular-nums">
                        &lt; {crop.minMoisture}%
                      </span>
                    </div>
                    <div>
                      <span className="text-slate-500 block">Target OFF</span>
                      <span className="font-mono font-bold text-emerald-700 tabular-nums">
                        {crop.targetMoisture}%
                      </span>
                    </div>
                    <div>
                      <span className="text-slate-500 block">Root Depth</span>
                      <span className="font-mono font-semibold text-slate-800 tabular-nums">
                        {crop.rootDepthCm} cm
                      </span>
                    </div>
                    <div>
                      <span className="text-slate-500 block">Daily Quota</span>
                      <span className="font-mono font-semibold text-slate-800 tabular-nums">
                        {crop.waterConsumptionLitersPerDay} L/day
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleActivateCrop(crop)}
                    className={`w-full py-2 px-3 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
                      isActive
                        ? 'bg-emerald-700 text-white'
                        : 'bg-slate-100 hover:bg-emerald-700 text-slate-800 hover:text-white'
                    }`}
                  >
                    {isActive ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>Active in Simulator</span>
                      </>
                    ) : (
                      <>
                        <span>Apply to Simulator</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </>
                    )}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
