import React, { useState } from 'react';
import { Droplets, ShieldCheck } from 'lucide-react';
import sensorImage from '../assets/images/sensor_field_closeup_1797311840108.jpg';
import greenhouseImage from '../assets/images/greenhouse_drip_system_1797311839848.jpg';

const STEPS = [
  {
    number: '01.',
    title: 'Continuous Capacitive Soil Sensing',
    description:
      'Dielectric soil probes measure volumetric water content directly inside the active root zone without electrolytic corrosion, sending live moisture readings every second.',
    metric: '10%–95% volumetric moisture range',
  },
  {
    number: '02.',
    title: 'Automated Hysteresis Pump Control',
    description:
      'When moisture falls below the crop minimum threshold, the controller energizes the pump relay. Once target saturation is reached, the pump shuts off cleanly to prevent waterlogging.',
    metric: 'Zero short-cycling or manual guesswork',
  },
  {
    number: '03.',
    title: 'Dry-Run Reservoir Protection',
    description:
      'Ultrasonic level sensing tracks usable tank volume continuously. If reservoir levels drop below the safety cutoff limit, pumping pauses immediately and triggers a critical alert.',
    metric: 'Safeguards submersible pump impellers',
  },
  {
    number: '04.',
    title: 'Microclimate Evapotranspiration Tracking',
    description:
      'Ambient air temperature and relative humidity sensors compute heat index and drying demand, adapting irrigation frequency to droughts, heatwaves, or rainfall.',
    metric: 'Real-time climate compensation',
  },
];

export const HowItWorksSection: React.FC = () => {
  const [sensorImgErr, setSensorImgErr] = useState(false);
  const [greenhouseImgErr, setGreenhouseImgErr] = useState(false);

  return (
    <section id="how-it-works" className="bg-slate-50 py-16 lg:py-20 border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Heading */}
        <div className="max-w-2xl mb-12">
          <div className="text-xs font-semibold text-emerald-700 tracking-wide mb-2">
            System Architecture
          </div>
          <h2
            className="font-display font-bold text-slate-900 tracking-tight text-2xl sm:text-4xl"
            style={{ textWrap: 'balance' }}
          >
            Closed-loop control engineered for real farm conditions
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-3 leading-relaxed">
            Instead of fixed timers that water fields during rain or leave roots dry during heatwaves, every irrigation cycle responds directly to physical soil and climate telemetry.
          </p>
        </div>

        {/* Asymmetric 2-Column Layout: Numbered Mechanisms + Photography */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left: Editorial Numbered List */}
          <div className="lg:col-span-6 divide-y divide-slate-200 border-y border-slate-200 bg-white rounded-2xl px-6">
            {STEPS.map((step) => (
              <div key={step.number} className="py-6">
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-sm font-semibold text-emerald-700 tabular-nums shrink-0">
                    {step.number}
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-bold text-slate-900">
                      {step.title}
                    </h3>
                    <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                      {step.description}
                    </p>
                    <p className="text-xs font-medium text-emerald-700 mt-2">
                      {step.metric}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Right: Two Clean Visual Cards */}
          <div className="lg:col-span-6 space-y-6">
            <div className="rounded-2xl overflow-hidden border border-slate-200 bg-white">
              <div className="aspect-[4/3] w-full overflow-hidden bg-emerald-950 relative">
                {!sensorImgErr ? (
                  <img
                    src={sensorImage}
                    alt="IoT capacitive soil moisture probe installed beside healthy tomato stems in dark moist soil"
                    referrerPolicy="no-referrer"
                    onError={() => setSensorImgErr(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-emerald-800 to-slate-900 flex flex-col items-center justify-center p-6 text-white text-center">
                    <Droplets className="w-10 h-10 text-emerald-300 mb-2" />
                    <span className="font-semibold text-sm">Root-Zone Capacitive Probe</span>
                  </div>
                )}
              </div>
              <div className="p-5">
                <div className="text-xs text-slate-500">
                  Field Telemetry · Capacitive Probe
                </div>
                <h3 className="font-display text-base font-bold text-slate-900 mt-1">
                  Targeted Moisture Measurement at Root Depth
                </h3>
                <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                  Measuring dielectric permittivity 20 to 75 cm below the surface prevents premature surface drying from triggering unnecessary watering.
                </p>
              </div>
            </div>

            <div className="rounded-2xl overflow-hidden border border-slate-200 bg-white">
              <div className="aspect-[4/3] w-full overflow-hidden bg-emerald-950 relative">
                {!greenhouseImgErr ? (
                  <img
                    src={greenhouseImage}
                    alt="Modern sunlit agricultural greenhouse with drip irrigation manifold lines and water storage tanks"
                    referrerPolicy="no-referrer"
                    onError={() => setGreenhouseImgErr(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-teal-800 to-slate-900 flex flex-col items-center justify-center p-6 text-white text-center">
                    <ShieldCheck className="w-10 h-10 text-emerald-300 mb-2" />
                    <span className="font-semibold text-sm">Manifold & Reservoir Protection</span>
                  </div>
                )}
              </div>
              <div className="p-5">
                <div className="text-xs text-slate-500">
                  Hardware Protection · Reservoir Monitoring
                </div>
                <h3 className="font-display text-base font-bold text-slate-900 mt-1">
                  Multi-Zone Drip Distribution & Tank Safety
                </h3>
                <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                  Storage head pressure and usable liters are tracked continuously so every zone receives calibrated flow without risking dry-run pump failure.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
