import React from 'react';
import { useIrrigation } from '../context/IrrigationContext';
import {
  Bell,
  X,
  AlertTriangle,
  Info,
  CheckCircle,
  AlertOctagon,
  Trash2,
} from 'lucide-react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export const AlertsDrawer: React.FC<Props> = ({ isOpen, onClose }) => {
  const { alerts, dismissAlert, clearAllAlerts } = useIrrigation();

  if (!isOpen) return null;

  const getIcon = (type: string) => {
    switch (type) {
      case 'critical':
        return <AlertOctagon className="w-4 h-4 text-rose-500 shrink-0" />;
      case 'warning':
        return <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0" />;
      case 'success':
        return <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />;
      default:
        return <Info className="w-4 h-4 text-sky-500 shrink-0" />;
    }
  };

  const getBorderColor = (type: string) => {
    switch (type) {
      case 'critical':
        return 'border-rose-200 bg-rose-50/70';
      case 'warning':
        return 'border-amber-200 bg-amber-50/70';
      case 'success':
        return 'border-emerald-200 bg-emerald-50/70';
      default:
        return 'border-slate-200 bg-slate-50/70';
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/50 backdrop-blur-2xs animate-in fade-in">
      <div className="bg-white w-full max-w-md h-full shadow-2xl flex flex-col border-l border-slate-200">
        {/* Header */}
        <div className="px-5 py-4 bg-slate-900 text-white flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-2">
            <Bell className="w-5 h-5 text-emerald-400" />
            <div>
              <h2 className="text-base font-bold">System Alerts & Notifications</h2>
              <p className="text-xs text-slate-400">Sensor alarms & safety cut-offs</p>
            </div>
          </div>
          <div className="flex items-center gap-1">
            {alerts.length > 0 && (
              <button
                onClick={clearAllAlerts}
                className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition cursor-pointer"
                title="Clear all"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            )}
            <button
              onClick={onClose}
              className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Alerts List */}
        <div className="p-4 overflow-y-auto space-y-2.5 flex-1">
          {alerts.length === 0 ? (
            <div className="py-16 text-center text-slate-400 text-sm">
              <CheckCircle className="w-10 h-10 mx-auto mb-2 text-emerald-500 opacity-80" />
              <p className="font-semibold text-slate-700">All Systems Nominal</p>
              <p className="text-xs text-slate-400 mt-1">No active sensor alarms or safety trips detected.</p>
            </div>
          ) : (
            alerts.map((alert) => (
              <div
                key={alert.id}
                className={`p-3.5 rounded-xl border text-xs flex items-start justify-between gap-3 transition ${getBorderColor(
                  alert.type
                )}`}
              >
                <div className="flex items-start gap-2.5">
                  <div className="mt-0.5">{getIcon(alert.type)}</div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-slate-900">{alert.title}</span>
                      <span className="text-[10px] text-slate-500 font-mono">
                        {alert.timestamp}
                      </span>
                    </div>
                    <p className="text-slate-600 mt-1 leading-relaxed">{alert.message}</p>
                    <div className="mt-1.5 text-[10px] font-semibold text-slate-400 uppercase tracking-wider">
                      Source: {alert.source}
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => dismissAlert(alert.id)}
                  className="text-slate-400 hover:text-slate-600 p-1 rounded-md hover:bg-white/60 transition cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 text-xs text-slate-500 flex justify-between items-center">
          <span>{alerts.length} notifications</span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 bg-slate-200 hover:bg-slate-300 text-slate-700 rounded-lg font-semibold transition cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
