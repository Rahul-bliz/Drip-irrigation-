import React, { useState } from 'react';
import { ArrowRight, Sprout } from 'lucide-react';
import heroImage from '../assets/images/hero_smart_irrigation_1797311839222.jpg';

export const WebsiteHero: React.FC = () => {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="overview" className="bg-white border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-10 pb-12 lg:pt-14 lg:pb-16">
        {/* 2-Column Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Column: Value Proposition */}
          <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
            <div className="text-xs font-medium text-emerald-700 tracking-wide">
              Sustainable Agriculture · Closed-Loop Water Management
            </div>

            <h1
              className="font-display font-bold text-slate-900 tracking-tight leading-[1.08] max-w-xl"
              style={{ fontSize: 'clamp(2.25rem, 4vw, 3.5rem)', textWrap: 'balance' }}
            >
              Precision Soil Irrigation That Saves Every Drop.
            </h1>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
              Traditional flood irrigation wastes up to half of agricultural freshwater through runoff and evaporation. Smart Irrigation System monitors root-zone moisture in real time and delivers water automatically only when crops need it.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <a
                href="#simulator"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 shadow-sm"
              >
                <span>Explore Live Simulator</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#how-it-works"
                className="inline-flex items-center px-4 py-3 text-sm font-semibold text-slate-700 hover:text-emerald-700 transition-colors whitespace-nowrap shrink-0 underline underline-offset-4 decoration-slate-300 hover:decoration-emerald-600"
              >
                See How It Works
              </a>
            </div>
          </div>

          {/* Right Column: Primary Visual Carrier */}
          <div className="lg:col-span-6 flex">
            <div className="relative w-full rounded-2xl overflow-hidden border border-slate-200 bg-emerald-950 min-h-[280px] sm:min-h-[360px]">
              {!imgError ? (
                <img
                  src={heroImage}
                  alt="Precision drip irrigation system watering sunlit green crop rows in fertile farmland"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover lg:absolute lg:inset-0"
                />
              ) : (
                <div className="w-full h-full min-h-[320px] bg-gradient-to-br from-emerald-900 via-emerald-800 to-teal-900 flex flex-col items-center justify-center p-8 text-center text-white">
                  <Sprout className="w-12 h-12 text-emerald-300 mb-3" />
                  <p className="font-display text-lg font-semibold">Precision Drip Irrigation</p>
                  <p className="text-sm text-emerald-200 mt-1 max-w-sm">
                    Automated soil moisture regulation tailored to root-zone crop demand.
                  </p>
                </div>
              )}

              {/* Contrast Scrim & Clean Caption */}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/85 via-slate-950/40 to-transparent p-5 text-white">
                <p className="text-xs text-emerald-200 font-medium">
                  Root-Zone Drip Delivery · Simulation Mode Ready
                </p>
                <p className="text-sm font-semibold mt-0.5">
                  Automated moisture hysteresis prevents overwatering and soil leaching.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Quantified Proof Strip */}
        <div className="mt-10 pt-8 border-t border-slate-200 grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          <div>
            <div className="font-mono text-2xl sm:text-3xl font-bold text-slate-900 tabular-nums">
              58%
            </div>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              Average freshwater conserved compared to flood irrigation
            </p>
          </div>

          <div>
            <div className="font-mono text-2xl sm:text-3xl font-bold text-slate-900 tabular-nums">
              8 Crops
            </div>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              Pre-calibrated moisture thresholds across vegetables, grains, and fruit
            </p>
          </div>

          <div>
            <div className="font-mono text-2xl sm:text-3xl font-bold text-slate-900 tabular-nums">
              1.0 Hz
            </div>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              Continuous soil dielectric, ambient temperature, and humidity sampling
            </p>
          </div>

          <div>
            <div className="font-mono text-2xl sm:text-3xl font-bold text-slate-900 tabular-nums">
              12%
            </div>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              Automatic low-reservoir cutoff threshold protecting pump motors
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
