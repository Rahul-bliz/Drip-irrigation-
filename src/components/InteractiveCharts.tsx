import React, { useState } from 'react';
import { useIrrigation } from '../context/IrrigationContext';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ReferenceLine,
} from 'recharts';
import {
  Activity,
  BarChart3,
  Layers,
  Clock,
  Sparkles,
} from 'lucide-react';

export const InteractiveCharts: React.FC = () => {
  const {
    telemetryHistory,
    settings,
    zones,
    waterSavedTodayLiters,
    totalWaterUsedTodayLiters,
  } = useIrrigation();

  const [activeTab, setActiveTab] = useState<'telemetry' | 'waterSavings' | 'zones'>('telemetry');

  // Comparative hourly data for Water Savings comparison
  const waterComparisonData = [
    { hour: '06:00', flood: 120, smartDrip: 45, saved: 75 },
    { hour: '08:00', flood: 180, smartDrip: 62, saved: 118 },
    { hour: '10:00', flood: 240, smartDrip: 88, saved: 152 },
    { hour: '12:00', flood: 150, smartDrip: 50, saved: 100 },
    { hour: '14:00', flood: 210, smartDrip: 70, saved: 140 },
    { hour: '16:00', flood: 190, smartDrip: 65, saved: 125 },
    { hour: 'Current', flood: Math.round(totalWaterUsedTodayLiters * 2.5), smartDrip: Math.round(totalWaterUsedTodayLiters), saved: Math.round(waterSavedTodayLiters) },
  ];

  // Zone status comparison
  const zoneComparisonData = zones.map((z) => ({
    name: z.name.split(' - ')[0],
    crop: z.crop.name.split(' ')[0],
    moisture: z.moisture,
    minThreshold: z.crop.minMoisture,
    targetThreshold: z.crop.targetMoisture,
    temperature: z.temperature,
    humidity: z.humidity,
  }));

  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-200/80">
      {/* Chart Tabs & Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-6">
        <div>
          <h3 className="text-base font-bold text-slate-800 flex items-center gap-2">
            <Activity className="w-5 h-5 text-emerald-600" />
            <span>Interactive Telemetry & Analytics</span>
          </h3>
          <p className="text-xs text-slate-500">Live dynamic streaming sensor graph with threshold bounding</p>
        </div>

        {/* Tab switch buttons */}
        <div className="flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200 text-xs self-stretch sm:self-auto">
          <button
            onClick={() => setActiveTab('telemetry')}
            className={`flex-1 sm:flex-none px-3 py-1.5 rounded-lg font-semibold transition cursor-pointer flex items-center justify-center gap-1.5 ${
              activeTab === 'telemetry'
                ? 'bg-emerald-600 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Clock className="w-3.5 h-3.5" />
            <span>Telemetry Stream</span>
          </button>

          <button
            onClick={() => setActiveTab('waterSavings')}
            className={`flex-1 sm:flex-none px-3 py-1.5 rounded-lg font-semibold transition cursor-pointer flex items-center justify-center gap-1.5 ${
              activeTab === 'waterSavings'
                ? 'bg-emerald-600 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <BarChart3 className="w-3.5 h-3.5" />
            <span>Water Conservation</span>
          </button>

          <button
            onClick={() => setActiveTab('zones')}
            className={`flex-1 sm:flex-none px-3 py-1.5 rounded-lg font-semibold transition cursor-pointer flex items-center justify-center gap-1.5 ${
              activeTab === 'zones'
                ? 'bg-emerald-600 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Field Zones</span>
          </button>
        </div>
      </div>

      {/* Tab 1: Real-time Telemetry Stream */}
      {activeTab === 'telemetry' && (
        <div>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={telemetryHistory} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="moistureGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.35} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0.0} />
                  </linearGradient>
                  <linearGradient id="tempGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#f59e0b" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="timeLabel" stroke="#94a3b8" fontSize={11} tickLine={false} />
                <YAxis domain={[0, 100]} stroke="#94a3b8" fontSize={11} tickLine={false} unit="%" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0f172a',
                    borderRadius: '12px',
                    color: '#fff',
                    border: 'none',
                    fontSize: '12px',
                    boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.2)',
                  }}
                  itemStyle={{ padding: '2px 0' }}
                />
                <Legend
                  verticalAlign="top"
                  height={36}
                  iconType="circle"
                  wrapperStyle={{ fontSize: '12px', paddingTop: '-10px' }}
                />

                {/* Min Threshold Reference Line (Pump ON threshold) */}
                <ReferenceLine
                  y={settings.minMoistureThreshold}
                  stroke="#ef4444"
                  strokeDasharray="4 4"
                  label={{
                    value: `Min Auto-ON: ${settings.minMoistureThreshold}%`,
                    position: 'insideBottomRight',
                    fill: '#ef4444',
                    fontSize: 10,
                  }}
                />

                {/* Target Moisture Reference Line (Pump OFF threshold) */}
                <ReferenceLine
                  y={settings.targetMoistureLevel}
                  stroke="#059669"
                  strokeDasharray="4 4"
                  label={{
                    value: `Target Auto-OFF: ${settings.targetMoistureLevel}%`,
                    position: 'insideTopRight',
                    fill: '#059669',
                    fontSize: 10,
                  }}
                />

                <Area
                  type="monotone"
                  dataKey="moisture"
                  name="Soil Moisture (%)"
                  stroke="#10b981"
                  strokeWidth={2.5}
                  fillOpacity={1}
                  fill="url(#moistureGrad)"
                  isAnimationActive={false}
                />
                <Area
                  type="monotone"
                  dataKey="humidity"
                  name="Air Humidity (%)"
                  stroke="#0284c7"
                  strokeWidth={1.5}
                  strokeDasharray="3 3"
                  fill="none"
                  isAnimationActive={false}
                />
                <Line
                  type="monotone"
                  dataKey="temperature"
                  name="Air Temp (°C)"
                  stroke="#f59e0b"
                  strokeWidth={2}
                  dot={false}
                  isAnimationActive={false}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="flex flex-wrap items-center justify-between text-xs text-slate-500 pt-3 border-t border-slate-100 gap-2">
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                Soil Moisture (Live ADC reading)
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                Trigger Bound ({settings.minMoistureThreshold}%)
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-700" />
                Target Satiation ({settings.targetMoistureLevel}%)
              </span>
            </div>
            <span className="font-mono text-[11px] text-slate-400">
              Sample rate: ~1.0 Hz (Telemetry points: {telemetryHistory.length})
            </span>
          </div>
        </div>
      )}

      {/* Tab 2: Water Savings Comparison */}
      {activeTab === 'waterSavings' && (
        <div>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={waterComparisonData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="hour" stroke="#94a3b8" fontSize={11} tickLine={false} />
                <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} unit=" L" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0f172a',
                    borderRadius: '12px',
                    color: '#fff',
                    border: 'none',
                    fontSize: '12px',
                  }}
                />
                <Legend verticalAlign="top" height={36} iconType="circle" wrapperStyle={{ fontSize: '12px' }} />
                <Bar dataKey="flood" name="Conventional Flood Irrigation (L)" fill="#f43f5e" radius={[4, 4, 0, 0]} />
                <Bar dataKey="smartDrip" name="Smart Irrigation Drip (L)" fill="#10b981" radius={[4, 4, 0, 0]} />
                <Bar dataKey="saved" name="Net Water Conserved (L)" fill="#0284c7" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-100 mt-3 text-xs text-emerald-900 flex items-center justify-between">
            <span className="font-medium flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-emerald-600" />
              Agronomic Finding: Autonomous threshold-controlled drip irrigation eliminates deep percolation and surface evaporation loss, saving 55-65% water.
            </span>
            <span className="font-bold text-emerald-700 whitespace-nowrap">~58% Net Reduction</span>
          </div>
        </div>
      )}

      {/* Tab 3: Multi-Zone Comparison */}
      {activeTab === 'zones' && (
        <div>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={zoneComparisonData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} tickLine={false} />
                <YAxis domain={[0, 100]} stroke="#94a3b8" fontSize={11} tickLine={false} unit="%" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0f172a',
                    borderRadius: '12px',
                    color: '#fff',
                    border: 'none',
                    fontSize: '12px',
                  }}
                />
                <Legend verticalAlign="top" height={36} iconType="circle" wrapperStyle={{ fontSize: '12px' }} />
                <Bar dataKey="moisture" name="Current Soil Moisture (%)" fill="#10b981" radius={[4, 4, 0, 0]} />
                <Bar dataKey="minThreshold" name="Min Trigger Threshold (%)" fill="#f59e0b" radius={[4, 4, 0, 0]} />
                <Bar dataKey="targetThreshold" name="Target Moisture (%)" fill="#0284c7" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 mt-3">
            {zones.map((zone) => (
              <div key={zone.id} className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs">
                <div className="font-bold text-slate-800">{zone.name}</div>
                <div className="text-slate-500 text-[11px]">{zone.crop.name}</div>
                <div className="mt-1 flex justify-between font-mono font-semibold">
                  <span>Moisture:</span>
                  <span className={zone.moisture < zone.crop.minMoisture ? 'text-rose-600 font-bold' : 'text-emerald-600'}>
                    {zone.moisture}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
