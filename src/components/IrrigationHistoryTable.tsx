import React from 'react';
import { useIrrigation } from '../context/IrrigationContext';
import {
  History,
  Download,
  Trash2,
  CheckCircle2,
  AlertOctagon,
  Clock,
  Droplets,
  Layers,
} from 'lucide-react';

export const IrrigationHistoryTable: React.FC = () => {
  const {
    irrigationLogs,
    clearHistory,
    exportLogsToCSV,
    pumpState,
  } = useIrrigation();

  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-200/80">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-600 flex items-center justify-center font-semibold">
            <History className="w-5 h-5 text-emerald-600" />
          </div>
          <div>
            <h3 className="font-bold text-slate-800 text-base">Irrigation Audit History</h3>
            <p className="text-xs text-slate-500">
              Automated trigger logs, duration tracking & water savings validation
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2 self-stretch sm:self-auto">
          <button
            onClick={exportLogsToCSV}
            disabled={irrigationLogs.length === 0}
            className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold shadow-2xs transition cursor-pointer disabled:opacity-50"
            title="Download CSV log for presentation and lab report"
          >
            <Download className="w-3.5 h-3.5 text-emerald-600" />
            <span>Export CSV</span>
          </button>

          <button
            onClick={clearHistory}
            disabled={irrigationLogs.length === 0}
            className="inline-flex items-center justify-center p-1.5 rounded-xl border border-slate-200 hover:bg-rose-50 hover:text-rose-600 hover:border-rose-200 text-slate-400 transition cursor-pointer disabled:opacity-50"
            title="Clear logs"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Logs Table */}
      <div className="overflow-x-auto rounded-xl border border-slate-100">
        <table className="w-full text-left text-xs border-collapse">
          <thead>
            <tr className="bg-slate-50 text-slate-600 border-b border-slate-200 font-semibold">
              <th className="py-2.5 px-3">Time</th>
              <th className="py-2.5 px-3">Zone / Crop</th>
              <th className="py-2.5 px-3">Trigger Mode</th>
              <th className="py-2.5 px-3 text-right">Moisture (Δ)</th>
              <th className="py-2.5 px-3 text-right">Duration</th>
              <th className="py-2.5 px-3 text-right">Water Used</th>
              <th className="py-2.5 px-3 text-right">Water Conserved</th>
              <th className="py-2.5 px-3 text-center">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {/* Live active session row if pump is running */}
            {pumpState.isRunning && (
              <tr className="bg-emerald-50/60 font-medium animate-pulse text-emerald-950">
                <td className="py-2.5 px-3 font-mono font-bold flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-600" />
                  Live Active
                </td>
                <td className="py-2.5 px-3">North Acre (Active)</td>
                <td className="py-2.5 px-3">
                  <span className="inline-block px-2 py-0.5 rounded-md bg-emerald-200 text-emerald-800 text-[10px] font-bold uppercase">
                    {pumpState.mode === 'auto' ? 'Autonomous Pump' : 'Manual Relay'}
                  </span>
                </td>
                <td className="py-2.5 px-3 text-right font-mono">In Progress...</td>
                <td className="py-2.5 px-3 text-right font-mono font-bold text-emerald-700">
                  {pumpState.activeSeconds}s
                </td>
                <td className="py-2.5 px-3 text-right font-mono text-slate-900 font-bold">
                  {(pumpState.activeSeconds * (pumpState.flowRateLpm / 60)).toFixed(1)} L
                </td>
                <td className="py-2.5 px-3 text-right font-mono text-emerald-600 font-bold">
                  {(pumpState.activeSeconds * (pumpState.flowRateLpm / 60) * 1.5).toFixed(1)} L
                </td>
                <td className="py-2.5 px-3 text-center">
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-600 text-white">
                    DISPENSING
                  </span>
                </td>
              </tr>
            )}

            {irrigationLogs.length === 0 && !pumpState.isRunning ? (
              <tr>
                <td colSpan={8} className="py-8 text-center text-slate-400">
                  <Clock className="w-8 h-8 mx-auto mb-2 opacity-40 text-slate-400" />
                  No irrigation sessions recorded yet. Trigger the pump or lower soil moisture to generate automated cycles.
                </td>
              </tr>
            ) : (
              irrigationLogs.map((log) => (
                <tr key={log.id} className="hover:bg-slate-50/70 transition">
                  <td className="py-2.5 px-3 font-mono text-slate-600">{log.timestamp}</td>
                  <td className="py-2.5 px-3 font-medium text-slate-800">
                    <div>{log.zoneName}</div>
                    <div className="text-[10px] text-slate-400">{log.cropName}</div>
                  </td>
                  <td className="py-2.5 px-3">
                    <span
                      className={`inline-block px-2 py-0.5 rounded-md text-[10px] font-semibold ${
                        log.triggerType.includes('Auto')
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {log.triggerType}
                    </span>
                  </td>
                  <td className="py-2.5 px-3 text-right font-mono">
                    <span className="text-rose-600">{log.startMoisture}%</span>
                    <span className="text-slate-400 mx-1">→</span>
                    <span className="text-emerald-700 font-bold">{log.endMoisture}%</span>
                  </td>
                  <td className="py-2.5 px-3 text-right font-mono text-slate-600">
                    {Math.floor(log.durationSeconds / 60)}m {log.durationSeconds % 60}s
                  </td>
                  <td className="py-2.5 px-3 text-right font-mono font-bold text-slate-800">
                    {log.waterUsedLiters} L
                  </td>
                  <td className="py-2.5 px-3 text-right font-mono font-bold text-emerald-600">
                    +{log.waterSavedLiters} L
                  </td>
                  <td className="py-2.5 px-3 text-center">
                    {log.status === 'Completed' ? (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                        <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                        Completed
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-rose-50 text-rose-700 border border-rose-200">
                        <AlertOctagon className="w-3 h-3 text-rose-600" />
                        Low Water Cutoff
                      </span>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
