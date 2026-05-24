import React, { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { DashboardView } from './components/DashboardView';
import { AirQualityLogsView } from './components/AirQualityLogsView';
import { HealthInsightsView } from './components/HealthInsightsView';
import { EquipmentSettingsView } from './components/EquipmentSettingsView';
import { ActiveView, HardwareDevice, AirQualityLog, SystemConfig, AirQualityData } from './types';
import { VibeAirLogo } from './components/VibeAirLogo';

export default function App() {
  const [activeView, setActiveView] = useState<ActiveView>('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isUpgraded, setIsUpgraded] = useState(false);
  const [scanning, setScanning] = useState(false);
  const [airQualityData, setAirQualityData] = useState<AirQualityData | null>(null);

  // Default Hardware devices matching Screen 1
  const [devices, setDevices] = useState<HardwareDevice[]>([
    { id: '1', name: 'VibeAir Pro v2', location: 'Living Room', icon: 'sensors', active: true, statusColor: 'primary', type: 'sensor' },
    { id: '2', name: 'Outdoor Unit', location: 'Balcony', icon: 'home_mini', active: false, statusColor: 'error', type: 'home_mini' }
  ]);

  // Default logs matching Screen 3 log table
  const [logs, setLogs] = useState<AirQualityLog[]>([
    { id: 'log-1', timestamp: 'Hari ini, 08:00', aqi: 42, status: 'GOOD', pm25: 12.5 },
    { id: 'log-2', timestamp: 'Hari ini, 06:30', aqi: 38, status: 'GOOD', pm25: 11.2 },
    { id: 'log-3', timestamp: 'Kemarin, 14:00', aqi: 78, status: 'MODERATE', pm25: 24.1 },
    { id: 'log-4', timestamp: 'Kemarin, 21:00', aqi: 82, status: 'MODERATE', pm25: 26.4 },
    { id: 'log-5', timestamp: '20 Nov, 09:30', aqi: 152, status: 'HAZARDOUS', pm25: 45.8 },
    { id: 'log-6', timestamp: '20 Nov, 04:00', aqi: 140, status: 'HAZARDOUS', pm25: 41.2 },
    { id: 'log-7', timestamp: '19 Nov, 12:00', aqi: 65, status: 'MODERATE', pm25: 18.9 },
    { id: 'log-8', timestamp: '19 Nov, 08:00', aqi: 45, status: 'GOOD', pm25: 13.1 }
  ]);

  // Alert toggles matching Bento Cards
  const [config, setConfig] = useState<SystemConfig>({
    aqiThreshold: true,
    healthWarnings: true,
    deviceHealth: true,
    autoUpdates: false
  });

  // Start with empty airQualityData for a pristine default state matching the mockup
  useEffect(() => {
    setAirQualityData(null);
  }, []);

  // Simulating live telemetry scanning across districts
  const handleStartScan = () => {
    setScanning(true);
    setTimeout(() => {
      const locations = ['North Jakarta', 'East Jakarta', 'West Jakarta', 'South Jakarta', 'Bogor Central'];
      const randomLoc = locations[Math.floor(Math.random() * locations.length)];
      const randomAqi = Math.floor(Math.random() * 160) + 15;
      
      let status: 'GOOD' | 'MODERATE' | 'HAZARDOUS' = 'GOOD';
      if (randomAqi > 50 && randomAqi <= 100) status = 'MODERATE';
      else if (randomAqi > 100) status = 'HAZARDOUS';

      setAirQualityData({
        aqi: randomAqi,
        status: status,
        location: randomLoc,
        coordinates: { lat: -6.2 + (Math.random() - 0.5) / 5, lon: 106.8 + (Math.random() - 0.5) / 5 },
        components: {
          pm2_5: +(Math.random() * 45).toFixed(1),
          pm10: +(Math.random() * 90).toFixed(1),
          co: +(Math.random() * 1200).toFixed(1),
          no2: +(Math.random() * 50).toFixed(1),
          o3: +(Math.random() * 90).toFixed(1)
        },
        timestamp: new Date().toLocaleTimeString()
      });

      // Also append this scan outcome into the historical log
      const dateObj = new Date();
      const newLog: AirQualityLog = {
        id: `scan-${Date.now()}`,
        timestamp: `Sensing scan, ${String(dateObj.getHours()).padStart(2, '0')}:${String(dateObj.getMinutes()).padStart(2, '0')}`,
        aqi: randomAqi,
        status: status,
        pm25: +(Math.random() * 45).toFixed(1)
      };
      setLogs(prev => [newLog, ...prev]);

      setScanning(false);
    }, 2000);
  };

  const currentView = () => {
    switch (activeView) {
      case 'dashboard':
        return (
          <DashboardView 
            data={airQualityData} 
            devices={devices} 
            onScan={handleStartScan}
            scanning={scanning}
            activeView={activeView}
            setActiveView={setActiveView}
          />
        );
      case 'logs':
        return <AirQualityLogsView logs={logs} setLogs={setLogs} />;
      case 'insights':
        return <HealthInsightsView onUpgradePlan={() => setIsUpgraded(true)} isUpgraded={isUpgraded} />;
      case 'settings':
        return (
          <EquipmentSettingsView 
            devices={devices} 
            setDevices={setDevices} 
            config={config} 
            setConfig={setConfig} 
            data={airQualityData}
            scanning={scanning}
          />
        );
    }
  };

  return (
    <div className="bg-surface font-sans text-on-surface h-screen flex flex-col lg:flex-row overflow-hidden pb-16 lg:pb-0">
      
      {/* Sidebar Navigation */}
      <Sidebar 
        activeView={activeView} 
        setActiveView={setActiveView} 
        onNewAnalysis={handleStartScan}
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col h-full overflow-hidden">
        
        {/* Top App Bar with active context */}
        <header className="flex justify-between items-center w-full px-6 lg:px-8 h-16 bg-white border-b border-gray-105 flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <VibeAirLogo className="w-8 h-8 lg:hidden shrink-0" />
              <h2 className="text-xl lg:text-2xl font-extrabold text-[#005f41] tracking-tight">
                VibeAir
              </h2>
            </div>
          </div>
          
          <div className="flex items-center gap-5 text-sm font-medium text-gray-600">
            <span className="hidden sm:inline-flex items-center gap-1.5 text-xs text-gray-500 font-bold uppercase tracking-wider">
              Status: <span className="text-[#005f41] font-extrabold">Online</span>
            </span>
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-gray-400 hover:text-[#005f41] cursor-pointer transition-colors p-1 rounded-full">notifications</span>
              <span className="material-symbols-outlined text-gray-400 hover:text-[#005f41] cursor-pointer transition-colors p-1 rounded-full">account_circle</span>
            </div>
          </div>
        </header>

        {/* Selected Dashboard / logs / Health screen viewport */}
        <div className="flex-1 overflow-hidden flex flex-col">
          {currentView()}
        </div>

      </div>

      {/* Mobile Bottom Navigation (Visible on responsive screens) */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-surface-container-lowest border-t border-outline-variant h-14 flex items-center justify-around z-40 shadow-lg">
        <button 
          onClick={() => setActiveView('dashboard')} 
          className={`flex flex-col items-center gap-0.5 ${activeView === 'dashboard' ? 'text-primary font-bold' : 'text-on-surface-variant'}`}
        >
          <span className="material-symbols-outlined text-[20px]">dashboard</span>
          <span className="text-[9px]">Home</span>
        </button>
        <button 
          onClick={() => setActiveView('logs')} 
          className={`flex flex-col items-center gap-0.5 ${activeView === 'logs' ? 'text-primary font-bold' : 'text-on-surface-variant'}`}
        >
          <span className="material-symbols-outlined text-[20px]">analytics</span>
          <span className="text-[9px]">Logs</span>
        </button>
        {/* Diagnostics floating scanner trigger */}
        <button 
          onClick={handleStartScan}
          disabled={scanning}
          className="bg-primary text-on-primary w-11 h-11 rounded-full -mt-8 shadow-md flex items-center justify-center hover:opacity-90 active:scale-95 transition-transform"
        >
          <span className={`material-symbols-outlined text-[22px] ${scanning ? 'animate-spin' : ''}`}>sync</span>
        </button>
        <button 
          onClick={() => setActiveView('insights')} 
          className={`flex flex-col items-center gap-0.5 ${activeView === 'insights' ? 'text-primary font-bold' : 'text-on-surface-variant'}`}
        >
          <span className="material-symbols-outlined text-[20px]">health_and_safety</span>
          <span className="text-[9px]">Health</span>
        </button>
        <button 
          onClick={() => setActiveView('settings')} 
          className={`flex flex-col items-center gap-0.5 ${activeView === 'settings' ? 'text-primary font-bold' : 'text-on-surface-variant'}`}
        >
          <span className="material-symbols-outlined text-[20px]">settings_input_component</span>
          <span className="text-[9px]">Settings</span>
        </button>
      </nav>
    </div>
  );
}
