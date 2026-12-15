import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-slate-200 py-12 text-sm text-slate-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-slate-200">
          <div className="md:col-span-5 space-y-2.5">
            <a
              href="#overview"
              className="font-display text-lg font-bold tracking-tight text-slate-900 inline-block"
            >
              Smart Irrigation System
            </a>
            <p className="text-xs sm:text-sm text-slate-600 max-w-sm leading-relaxed">
              Automated soil moisture regulation and water conservation platform built to reduce agricultural freshwater waste through closed-loop sensing.
            </p>
          </div>

          <div className="md:col-span-3 space-y-2">
            <div className="text-xs font-semibold text-slate-900">Navigation</div>
            <ul className="space-y-1.5 text-xs sm:text-sm">
              <li>
                <a href="#overview" className="hover:text-emerald-700 transition-colors">
                  Overview
                </a>
              </li>
              <li>
                <a href="#how-it-works" className="hover:text-emerald-700 transition-colors">
                  How It Works
                </a>
              </li>
              <li>
                <a href="#simulator" className="hover:text-emerald-700 transition-colors">
                  Live Simulator
                </a>
              </li>
              <li>
                <a href="#crops" className="hover:text-emerald-700 transition-colors">
                  Crop Profiles
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-emerald-700 transition-colors">
                  Request Estimate
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-2">
            <div className="text-xs font-semibold text-slate-900">Supported Architecture</div>
            <ul className="space-y-1.5 text-xs sm:text-sm text-slate-600">
              <li>Capacitive Root-Zone Moisture Sensing</li>
              <li>Autonomous Hysteresis Relay Control</li>
              <li>Ultrasonic Reservoir Dry-Run Interlock</li>
              <li>Real-Time Evapotranspiration Compensation</li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <span>© {new Date().getFullYear()} Smart Irrigation System. All rights reserved.</span>
          <span>Simulation Mode – No Physical Hardware Connected</span>
        </div>
      </div>
    </footer>
  );
};
