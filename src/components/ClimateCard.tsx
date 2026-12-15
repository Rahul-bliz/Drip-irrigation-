import React from 'react';
import { useIrrigation } from '../context/IrrigationContext';
import {
  Thermometer,
  CloudSun,
  Flame,
  Wind,
  SunMedium,
  Sliders,
} from 'lucide-react';

export const ClimateCard: React.FC = () => {
  const {
    temperature,
    humidity,
    heatIndex,
    evapotranspirationIndex,
    overrideTemperature,
    overrideHumidity,
  } = useIrrigation();

  const getEvapoBadgeColor = (val: string) => {
    switch (val) {
      case 'Severe':
        return 'text-rose-700 bg-rose-50 border-rose-200';
      case 'High':
        return 'text-amber-700 bg-amber-50 border-amber-200';
      case 'Moderate':
        return 'text-emerald-700 bg-emerald-50 border-emerald-200';
      default:
        return 'text-sky-700 bg-sky-50 border-sky-200';
    }
  };

  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-200/80 hover:shadow-md transition relative flex flex-col justify-between">
      <div>
        {/* Header */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-600 flex items-center justify-center font-semibold">
              <CloudSun className="w-5 h-5 text-amber-600" />
            </div>
            <div>
              <h3 className="font-bold text-slate-800 text-base">Climate & Microclimate</h3>
              <p className="text-xs text-slate-500">DHT22 Digital Sensor</p>
            </div>
          </div>

          <div
            className={`px-2.5 py-1 rounded-full border text-xs font-semibold ${getEvapoBadgeColor(
              evapotranspirationIndex
            )}`}
          >
            <span>Evapotranspiration: {evapotranspirationIndex}</span>
          </div>
        </div>

        {/* Ambient Metrics */}
        <div className="grid grid-cols-2 gap-3 my-2">
          {/* Temperature */}
          <div className="p-3.5 rounded-xl bg-gradient-to-br from-amber-500/5 to-rose-500/5 border border-amber-200/60">
            <div className="flex items-center justify-between text-amber-700 mb-1">
              <span className="text-xs font-semibold flex items-center gap-1">
                <Thermometer className="w-4 h-4 text-amber-600" />
                Air Temp
              </span>
              <span className="text-[10px] font-medium text-slate-400">Ambient</span>
            </div>
            <div className="text-3xl font-extrabold text-slate-900 tracking-tight">
              {temperature.toFixed(1)}
              <span className="text-base text-amber-600 font-bold ml-0.5">°C</span>
            </div>
            <p className="text-[11px] text-slate-500 mt-1">
              Feels like <strong className="text-slate-700">{heatIndex}°C</strong> (Heat Index)
            </p>
          </div>

          {/* Humidity */}
          <div className="p-3.5 rounded-xl bg-gradient-to-br from-sky-500/5 to-teal-500/5 border border-sky-200/60">
            <div className="flex items-center justify-between text-sky-700 mb-1">
              <span className="text-xs font-semibold flex items-center gap-1">
                <Wind className="w-4 h-4 text-sky-600" />
                Relative Humidity
              </span>
              <span className="text-[10px] font-medium text-slate-400">RH %</span>
            </div>
            <div className="text-3xl font-extrabold text-slate-900 tracking-tight">
              {humidity.toFixed(0)}
              <span className="text-base text-sky-600 font-bold ml-0.5">%</span>
            </div>
            <p className="text-[11px] text-slate-500 mt-1">
              Dew point: <strong className="text-slate-700">{(temperature - (100 - humidity) / 5).toFixed(1)}°C</strong>
            </p>
          </div>
        </div>
      </div>

      {/* Sliders for Temp & Humidity */}
      <div className="mt-2 pt-3 border-t border-slate-100 space-y-2">
        <div>
          <div className="flex justify-between text-[11px] text-slate-600 mb-1">
            <span className="font-semibold flex items-center gap-1">
              <Thermometer className="w-3 h-3 text-amber-500" /> Adjust Temp
            </span>
            <span className="font-mono font-bold text-amber-700">{temperature.toFixed(1)}°C</span>
          </div>
          <input
            type="range"
            min="15"
            max="45"
            step="0.5"
            value={temperature}
            onChange={(e) => overrideTemperature(parseFloat(e.target.value))}
            className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-amber-500"
          />
        </div>

        <div>
          <div className="flex justify-between text-[11px] text-slate-600 mb-1">
            <span className="font-semibold flex items-center gap-1">
              <Wind className="w-3 h-3 text-sky-500" /> Adjust Humidity
            </span>
            <span className="font-mono font-bold text-sky-700">{humidity.toFixed(0)}%</span>
          </div>
          <input
            type="range"
            min="20"
            max="95"
            step="1"
            value={humidity}
            onChange={(e) => overrideHumidity(parseFloat(e.target.value))}
            className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-sky-500"
          />
        </div>
      </div>
    </div>
  );
};
