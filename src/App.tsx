/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { IrrigationProvider } from './context/IrrigationContext';
import { Header } from './components/Header';
import { WebsiteHero } from './components/WebsiteHero';
import { HowItWorksSection } from './components/HowItWorksSection';
import { SimulationBanner } from './components/SimulationBanner';
import { SoilMoistureGauge } from './components/SoilMoistureGauge';
import { PumpControlCard } from './components/PumpControlCard';
import { WaterTankVisual } from './components/WaterTankVisual';
import { ClimateCard } from './components/ClimateCard';
import { WaterConservationCard } from './components/WaterConservationCard';
import { InteractiveCharts } from './components/InteractiveCharts';
import { SimulationControlPanel } from './components/SimulationControlPanel';
import { IrrigationHistoryTable } from './components/IrrigationHistoryTable';
import { CropCatalogSection } from './components/CropCatalogSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { CropSelectorModal } from './components/CropSelectorModal';
import { SettingsModal } from './components/SettingsModal';
import { AlertsDrawer } from './components/AlertsDrawer';

const WebsiteContent: React.FC = () => {
  const [isCropModalOpen, setIsCropModalOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isAlertsOpen, setIsAlertsOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white flex flex-col text-slate-900">
      {/* Top Bar Contract: Brand — Nav Links — Primary Action */}
      <Header />

      <main className="flex-1">
        {/* Section 1: Hero & Quantified Proof Strip */}
        <WebsiteHero />

        {/* Section 2: Problem, Mechanism & Field Hardware */}
        <HowItWorksSection />

        {/* Section 3: Interactive Live Simulator & Telemetry Dashboard */}
        <section id="simulator" className="bg-slate-50/70 py-16 lg:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-6">
            <div className="max-w-2xl">
              <div className="text-xs font-semibold text-emerald-700 tracking-wide mb-2">
                Interactive Control Console
              </div>
              <h2
                className="font-display font-bold text-slate-900 tracking-tight text-2xl sm:text-4xl"
                style={{ textWrap: 'balance' }}
              >
                Test live soil moisture regulation without physical hardware
              </h2>
              <p className="text-sm sm:text-base text-slate-600 mt-3 leading-relaxed">
                Adjust soil moisture, ambient temperature, humidity, or reservoir levels below to watch the autonomous relay logic, dry-run protection, and Recharts telemetry respond in real time.
              </p>
            </div>

            {/* Simulator Workspace Toolbar */}
            <SimulationBanner
              onOpenCropSelector={() => setIsCropModalOpen(true)}
              onOpenAlerts={() => setIsAlertsOpen(true)}
              onOpenSettings={() => setIsSettingsOpen(true)}
            />

            {/* Interactive Hardware Simulator Testbed */}
            <SimulationControlPanel />

            {/* Core 4 Telemetry & Actuator Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
              <SoilMoistureGauge />
              <PumpControlCard />
              <WaterTankVisual />
              <ClimateCard />
            </div>

            {/* Conservation & Interactive Recharts Telemetry */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
              <div className="lg:col-span-1">
                <WaterConservationCard />
              </div>
              <div className="lg:col-span-2">
                <InteractiveCharts />
              </div>
            </div>

            {/* Irrigation Audit Log & CSV Export */}
            <IrrigationHistoryTable />
          </div>
        </section>

        {/* Section 4: Crop Intelligence Catalog */}
        <CropCatalogSection />

        {/* Section 5: Field Deployment & Sizing Estimate Form */}
        <ContactSection />
      </main>

      {/* Quiet Website Footer */}
      <Footer />

      {/* Modals & Drawers */}
      <CropSelectorModal
        isOpen={isCropModalOpen}
        onClose={() => setIsCropModalOpen(false)}
      />

      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
      />

      <AlertsDrawer
        isOpen={isAlertsOpen}
        onClose={() => setIsAlertsOpen(false)}
      />
    </div>
  );
};

export default function App() {
  return (
    <IrrigationProvider>
      <WebsiteContent />
    </IrrigationProvider>
  );
}
