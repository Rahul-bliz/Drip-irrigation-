import React, { useState } from 'react';
import { CROPS_CATALOG } from '../data/crops';
import { CheckCircle2, AlertCircle } from 'lucide-react';

export const ContactSection: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [acreage, setAcreage] = useState('5');
  const [cropId, setCropId] = useState(CROPS_CATALOG[0].id);
  const [notes, setNotes] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!name.trim()) {
      setError('Please enter your full name or farm name.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }

    const parsedAcres = parseFloat(acreage);
    if (isNaN(parsedAcres) || parsedAcres <= 0) {
      setError('Please specify a valid irrigated land area in acres.');
      return;
    }

    setSubmitted(true);
  };

  const selectedCropName = CROPS_CATALOG.find((c) => c.id === cropId)?.name.split(' (')[0] || 'Tomato';

  return (
    <section id="contact" className="bg-slate-50 py-16 lg:py-20 border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Conservation Summary */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <div className="text-xs font-semibold text-emerald-700 tracking-wide mb-2">
                Field Deployment
              </div>
              <h2
                className="font-display font-bold text-slate-900 tracking-tight text-2xl sm:text-4xl"
                style={{ textWrap: 'balance' }}
              >
                Plan an automated irrigation rollout for your farm
              </h2>
              <p className="text-sm sm:text-base text-slate-600 mt-3 leading-relaxed">
                Share your field acreage and primary crop to estimate sensor node count, pump relay sizing, and projected annual water savings.
              </p>
            </div>

            <div className="border-t border-slate-200 pt-6 space-y-4">
              <div className="flex items-baseline justify-between border-b border-slate-200 pb-3">
                <span className="text-sm text-slate-600">Typical payback period</span>
                <span className="font-mono text-base font-bold text-slate-900 tabular-nums">1–2 harvest cycles</span>
              </div>
              <div className="flex items-baseline justify-between border-b border-slate-200 pb-3">
                <span className="text-sm text-slate-600">Recommended sensor spacing</span>
                <span className="font-mono text-base font-bold text-slate-900 tabular-nums">1 node / 1.5 acres</span>
              </div>
              <div className="flex items-baseline justify-between">
                <span className="text-sm text-slate-600">Average pumping energy reduction</span>
                <span className="font-mono text-base font-bold text-emerald-700 tabular-nums">45%–58%</span>
              </div>
            </div>
          </div>

          {/* Right Column: Validated Assessment Form */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8">
            {submitted ? (
              <div className="py-8 text-center space-y-4">
                <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 className="font-display text-xl font-bold text-slate-900">
                  Field Assessment Request Recorded
                </h3>
                <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                  Thank you, <strong className="text-slate-900">{name}</strong>. We have generated a preliminary configuration estimate for{' '}
                  <strong className="text-slate-900">{acreage} acres</strong> of{' '}
                  <strong className="text-slate-900">{selectedCropName}</strong> (recommended: {Math.max(1, Math.ceil(parseFloat(acreage) / 1.5))} capacitive moisture nodes) and queued details for <span className="font-mono text-slate-800">{email}</span>.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName('');
                    setEmail('');
                    setNotes('');
                  }}
                  className="px-5 py-2.5 rounded-lg border border-slate-200 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  Submit Another Estimate
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                <h3 className="font-display text-lg font-bold text-slate-900">
                  Request Farm Sizing Estimate
                </h3>

                {error && (
                  <div
                    role="alert"
                    className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 text-xs font-medium flex items-center gap-2"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{error}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Full Name / Farm Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Aarav Patel · Green Valley Farms"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:border-emerald-600"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="grower@example.com"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:border-emerald-600"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-acres" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Irrigated Area (Acres)
                    </label>
                    <input
                      id="contact-acres"
                      type="number"
                      min="0.5"
                      step="0.5"
                      value={acreage}
                      onChange={(e) => setAcreage(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900 font-mono tabular-nums focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:border-emerald-600"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-crop" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Primary Crop
                    </label>
                    <select
                      id="contact-crop"
                      value={cropId}
                      onChange={(e) => setCropId(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:border-emerald-600"
                    >
                      {CROPS_CATALOG.map((crop) => (
                        <option key={crop.id} value={crop.id}>
                          {crop.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-notes" className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Water Source & Field Notes (Optional)
                  </label>
                  <textarea
                    id="contact-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Borewell reservoir capacity, soil type, or existing drip lines..."
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:border-emerald-600"
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <span className="text-xs text-slate-500">
                    Instant node & water savings sizing calculation on submit.
                  </span>
                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    Calculate Deployment Estimate
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
