import React, { useState } from 'react';
import { HardwareDevice, SystemConfig, AirQualityData } from '../types';

interface EquipmentSettingsViewProps {
  devices: HardwareDevice[];
  setDevices: React.Dispatch<React.SetStateAction<HardwareDevice[]>>;
  config: SystemConfig;
  setConfig: React.Dispatch<React.SetStateAction<SystemConfig>>;
  data: AirQualityData | null;
  scanning: boolean;
}

export function EquipmentSettingsView({
  devices,
  setDevices,
  config,
  setConfig,
  data,
  scanning
}: EquipmentSettingsViewProps) {
  const [calibrating, setCalibrating] = useState(false);
  const [lastSyncText, setLastSyncText] = useState('4 days ago');
  const [updating, setUpdating] = useState(false);
  const [isUpdated, setIsUpdated] = useState(false);
  const [showSupportChat, setShowSupportChat] = useState(false);
  const [chatMessage, setChatMessage] = useState('');
  const [chatHistory, setChatHistory] = useState<Array<{ sender: 'user' | 'support'; text: string }>>([
    { sender: 'support', text: 'Hello! VibeAir Support here. How can I help you with your environmental hardware today?' }
  ]);

  // Handle toggle switches
  const handleToggle = (key: keyof SystemConfig) => {
    setConfig(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  // Simulate Recalibration
  const handleRecalibrate = () => {
    setCalibrating(true);
    setTimeout(() => {
      setCalibrating(false);
      setLastSyncText('Just now');
    }, 2000);
  };

  // Simulate Firmware Update
  const handleFirmwareUpdate = () => {
    setUpdating(true);
    setTimeout(() => {
      setUpdating(false);
      setIsUpdated(true);
    }, 2000);
  };

  // Simulated Hardware Adding
  const addNewHardware = () => {
    const locations = ['Bedroom', 'Office Loft', 'Kitchen', 'Library'];
    const randomLoc = locations[Math.floor(Math.random() * locations.length)];
    const newId = (devices.length + 1).toString();
    const newDev: HardwareDevice = {
      id: newId,
      name: `VibeAir Node v${newId}`,
      location: randomLoc,
      icon: Math.random() > 0.5 ? 'sensors' : 'home_mini',
      active: true,
      statusColor: 'primary',
      type: 'sensor'
    };
    setDevices(prev => [...prev, newDev]);
  };

  // Send support chat message
  const sendChat = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatMessage.trim()) return;
    const userMsg = chatMessage;
    setChatHistory(prev => [...prev, { sender: 'user', text: userMsg }]);
    setChatMessage('');

    setTimeout(() => {
      const responses = [
        "I've checked your sensor connection. Everything looks optimal!",
        "To recalibrate properly, please place the outdoor node away from direct sunlight.",
        "Your firmware v4.2.0 is fully stable. PM2.5 compensation filters are currently active.",
        "Yes, VibeAir systems can be connected to up to 12 active monitoring nodes simultaneously."
      ];
      const randomReply = responses[Math.floor(Math.random() * responses.length)];
      setChatHistory(prev => [...prev, { sender: 'support', text: randomReply }]);
    }, 1000);
  };

  // Handle PDF report download simulation
  const handleDownloadPDF = () => {
    const hasData = !!data && !scanning;
    const reportText = `VIBEAIR ENVIRONMENTAL READINGS REPORT\n` +
      `========================================\n` +
      `Timestamp: ${new Date().toLocaleString()}\n` +
      `Report Status: ${hasData ? 'LIVE_DIAGNOSTICS' : 'BASELINE_CONFIG'}\n` +
      `Location: ${hasData ? data.location : 'VibeAir Local System Hub'}\n` +
      `Air Quality Index (AQI): ${hasData ? `${data.aqi} (${data.status})` : 'Baseline - Good (42)'}\n` +
      `Coordinates: ${hasData ? `${data.coordinates.lat.toFixed(4)} N, ${data.coordinates.lon.toFixed(4)} E` : '-6.2088 N, 106.8456 E'}\n\n` +
      `Pollutant Diagnostics:\n` +
      `  - PM 2.5: ${hasData ? `${data.components.pm2_5} µg/m³` : '12.5 µg/m³'}\n` +
      `  - PM 10: ${hasData ? `${data.components.pm10} µg/m³` : '24.3 µg/m³'}\n` +
      `  - CO: ${hasData ? `${(data.components.co / 100).toFixed(1)} mg/m³` : '3.2 mg/m³'}\n` +
      `  - NO2: ${hasData ? `${data.components.no2} ppb` : '14.8 ppb'}\n` +
      `  - O3: ${hasData ? `${data.components.o3} ppb` : '31.2 ppb'}\n\n` +
      `Hardware Telemetry Baselines:\n` +
      `  - Connected Grid Nodes: ${devices.length}\n` +
      `  - System Health Status: PASS\n` +
      `  - Calibration Cycle: ${lastSyncText}\n` +
      `  - Firmware Version: v4.2.0 (STABLE)\n` +
      `----------------------------------------\n` +
      `Report generated automatically via local sensing stations.`;
    
    try {
      const blob = new Blob([reportText], { type: 'text/plain' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      const downloadName = hasData 
        ? `VibeAir_Report_${data.location.replace(/\s+/g, '_')}.txt`
        : `VibeAir_Hardware_Baseline_Report.txt`;
      link.download = downloadName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } catch (err) {
      console.error(err);
    }
  };

  const activeCount = devices.filter(d => d.active).length;

  return (
    <div className="flex-1 p-6 lg:p-8 bg-background overflow-y-auto custom-scrollbar">
      <div className="max-w-5xl mx-auto flex flex-col gap-8">
        
        {/* Header Section */}
        <div className="flex justify-between items-center flex-wrap gap-4 border-b border-outline-variant/30 pb-6">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight text-primary">Equipment Settings</h1>
            <p className="text-sm text-on-surface-variant font-medium mt-1">Manage your active environmental hardware grid on a single control pane.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          
          {/* 1. Connected Devices Card (Column span 8, Row 1) */}
          <div className="lg:col-span-8 flex flex-col">
            <section className="bg-white border border-outline-variant/70 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow h-full flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-5 select-none">
                  <h2 className="text-xs font-extrabold text-[#005f41] uppercase tracking-wider flex items-center gap-2.5">
                    <span className="material-symbols-outlined text-primary text-xl">router</span>
                    Connected Devices
                  </h2>
                  <span className="text-[10px] font-extrabold text-[#005f41] bg-[#005f41]/10 px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                    {activeCount} Active
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-5">
                  {devices.map(dev => (
                    <div 
                      key={dev.id} 
                      onClick={() => {
                        setDevices(prev => prev.map(d => d.id === dev.id ? { ...d, active: !d.active } : d));
                      }}
                      className={`flex items-center justify-between p-4 bg-surface border rounded-xl hover:border-primary transition-all duration-200 cursor-pointer ${
                        dev.active 
                          ? 'border-outline-variant/80 shadow-sm opacity-100' 
                          : 'border-outline-variant/30 opacity-60'
                      }`}
                    >
                      <div className="flex items-center space-x-3 overflow-hidden">
                        <div className={`w-9 h-9 flex-shrink-0 rounded-lg flex items-center justify-center ${
                          dev.active ? 'bg-primary-container/20 text-primary' : 'bg-surface-container-highest text-on-surface-variant'
                        }`}>
                          <span className="material-symbols-outlined text-lg">{dev.icon}</span>
                        </div>
                        <div className="truncate">
                          <h3 className="text-xs font-bold truncate text-on-surface">{dev.name}</h3>
                          <p className="text-[10px] text-on-surface-variant font-medium">{dev.location}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2 flex-shrink-0 ml-2">
                        <span className={`w-2.5 h-2.5 rounded-full ${dev.active ? 'bg-primary' : 'bg-red-400'}`}></span>
                        <span className="material-symbols-outlined text-on-surface-variant text-[16px]">chevron_right</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <button 
                onClick={addNewHardware}
                className="w-full py-3 border-2 border-dashed border-outline-variant/50 rounded-xl text-xs font-bold text-on-surface-variant hover:bg-surface-container-low/30 hover:border-primary/80 hover:text-primary transition-all flex items-center justify-center gap-2 cursor-pointer shadow-sm mt-4"
              >
                <span className="material-symbols-outlined text-base">add_circle</span>
                <span>Add New Hardware</span>
              </button>
            </section>
          </div>

          {/* 2. Calibration Card (Column span 4, Row 1) */}
          <div className="lg:col-span-4 flex flex-col">
            <section className="bg-white border border-outline-variant/70 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between h-full">
              <div>
                <div className="flex items-center justify-between mb-5 select-none">
                  <h2 className="text-xs font-extrabold text-[#005ac2] uppercase tracking-wider flex items-center gap-2.5">
                    <span className="material-symbols-outlined text-tertiary text-xl">biotech</span>
                    Hardware Calibration
                  </h2>
                </div>
                <p className="text-xs text-on-surface-variant mb-5 leading-relaxed">
                  Sync VibeAir hardware metrics with localized baselines for pristine molecular accuracy. Recommended monthly.
                </p>
                <div className="flex items-center justify-between mb-4 px-3.5 py-2.5 bg-surface rounded-xl border border-outline-variant/30 text-xs">
                  <span className="text-on-surface-variant font-medium">Last Sync:</span>
                  <span className="font-bold text-primary transition-all">{lastSyncText}</span>
                </div>
              </div>
              <button 
                onClick={handleRecalibrate}
                disabled={calibrating}
                className="w-full py-2.5 bg-tertiary text-on-tertiary rounded-xl text-xs font-bold hover:opacity-90 active:scale-[0.98] transition-all flex items-center justify-center gap-2 shadow-sm cursor-pointer mt-auto"
              >
                <span className={`material-symbols-outlined text-base ${calibrating ? 'animate-spin' : ''}`}>
                  {calibrating ? 'sync' : 'refresh'}
                </span>
                <span>{calibrating ? 'Recalibrating...' : 'Recalibrate'}</span>
              </button>
            </section>
          </div>

          {/* 3. Alerts Card (Column span 4, Row 2) */}
          <div className="lg:col-span-4 flex flex-col">
            <section className="bg-white border border-outline-variant/70 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between h-full">
              <div>
                <div className="flex items-center justify-between mb-5 select-none">
                  <h3 className="text-xs font-extrabold text-[#005f41] uppercase tracking-wider flex items-center gap-2.5">
                    <span className="material-symbols-outlined text-primary text-xl">notifications_active</span>
                    Alerts
                  </h3>
                </div>
                <div className="space-y-4">
                  <div className="flex items-start justify-between">
                    <div className="space-y-0.5 pr-2">
                      <span className="text-xs font-bold text-on-surface">AQI Threshold Alerts</span>
                      <p className="text-[10px] text-on-surface-variant opacity-75 leading-tight">Send hardware warnings when custom AQI threshold limits are crossed.</p>
                    </div>
                    <button
                      onClick={() => handleToggle('aqiThreshold')}
                      className={`w-10 h-5.5 flex items-center rounded-full p-0.5 cursor-pointer transition-colors duration-300 shrink-0 ${
                        config.aqiThreshold ? 'bg-[#005f41]' : 'bg-outline-variant/40'
                      }`}
                    >
                      <div className={`w-4.5 h-4.5 bg-white rounded-full shadow-md transition-all duration-200 transform ${config.aqiThreshold ? 'translate-x-4.5 bg-white' : 'translate-x-0 bg-white'}`}></div>
                    </button>
                  </div>
                  <div className="flex items-start justify-between pt-3 border-t border-gray-100">
                    <div className="space-y-0.5 pr-2">
                      <span className="text-xs font-bold text-on-surface">Health Warning Advisories</span>
                      <p className="text-[10px] text-on-surface-variant opacity-75 leading-tight">Deliver instantaneous medical advisory and air hygiene suggestions.</p>
                    </div>
                    <button
                      onClick={() => handleToggle('healthWarnings')}
                      className={`w-10 h-5.5 flex items-center rounded-full p-0.5 cursor-pointer transition-colors duration-300 shrink-0 ${
                        config.healthWarnings ? 'bg-[#005f41]' : 'bg-outline-variant/40'
                      }`}
                    >
                      <div className={`w-4.5 h-4.5 bg-white rounded-full shadow-md transition-all duration-200 transform ${config.healthWarnings ? 'translate-x-4.5 bg-white' : 'translate-x-0 bg-white'}`}></div>
                    </button>
                  </div>
                </div>
              </div>
            </section>
          </div>

          {/* 4. System Configuration Card (Column span 4, Row 2) */}
          <div className="lg:col-span-4 flex flex-col">
            <section className="bg-white border border-outline-variant/70 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between h-full">
              <div>
                <div className="flex items-center justify-between mb-5 select-none">
                  <h3 className="text-xs font-extrabold text-[#005f41] uppercase tracking-wider flex items-center gap-2.5">
                    <span className="material-symbols-outlined text-primary text-xl">settings</span>
                    System Configuration
                  </h3>
                </div>
                <div className="space-y-4">
                  <div className="flex items-start justify-between">
                    <div className="space-y-0.5 pr-2">
                       <span className="text-xs font-bold text-on-surface">Device Health Sensing</span>
                      <p className="text-[10px] text-on-surface-variant opacity-75 leading-tight">Check the active operations and physical system integrity on layout.</p>
                    </div>
                    <button
                      onClick={() => handleToggle('deviceHealth')}
                      className={`w-10 h-5.5 flex items-center rounded-full p-0.5 cursor-pointer transition-colors duration-300 shrink-0 ${
                        config.deviceHealth ? 'bg-[#005f41]' : 'bg-outline-variant/40'
                      }`}
                    >
                      <div className={`w-4.5 h-4.5 bg-white rounded-full shadow-md transition-all duration-200 transform ${config.deviceHealth ? 'translate-x-4.5 bg-white' : 'translate-x-0 bg-white'}`}></div>
                    </button>
                  </div>
                  <div className="flex items-start justify-between pt-3 border-t border-gray-100">
                    <div className="space-y-0.5 pr-2">
                      <span className="text-xs font-bold text-on-surface">Background Auto Updates</span>
                      <p className="text-[10px] text-on-surface-variant opacity-75 leading-tight">Silently push minor software improvements to local sensor nodes.</p>
                    </div>
                    <button
                      onClick={() => handleToggle('autoUpdates')}
                      className={`w-10 h-5.5 flex items-center rounded-full p-0.5 cursor-pointer transition-colors duration-300 shrink-0 ${
                        config.autoUpdates ? 'bg-[#005f41]' : 'bg-outline-variant/40'
                      }`}
                    >
                      <div className={`w-4.5 h-4.5 bg-white rounded-full shadow-md transition-all duration-200 transform ${config.autoUpdates ? 'translate-x-4.5 bg-white' : 'translate-x-0 bg-white'}`}></div>
                    </button>
                  </div>
                </div>
              </div>
            </section>
          </div>

          {/* 5. Firmware Status Card (Column span 4, Row 2) */}
          <div className="lg:col-span-4 flex flex-col">
            <section className="bg-white border border-outline-variant/70 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between h-full">
              <div>
                <div className="flex items-center justify-between mb-5 select-none">
                  <h3 className="text-xs font-extrabold text-[#005f41] uppercase tracking-wider flex items-center gap-2.5">
                    <span className="material-symbols-outlined text-primary text-xl">system_update</span>
                    Firmware Status
                  </h3>
                  <div className="px-2 py-0.5 bg-[#005f41]/10 text-[#005f41] text-[9px] font-extrabold rounded uppercase tracking-wider">STABLE</div>
                </div>
                <p className="text-xs text-on-surface-variant mb-5 leading-relaxed">
                  Your physical microcomputing hardware core runs on latest firmware with deep neural compensation modules.
                </p>
                <div className="flex items-center space-x-2 text-[11px] text-on-surface-variant mb-4 pl-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#005f41] animate-pulse"></span>
                  <span className="font-bold">PM2.5 compensation fully active</span>
                </div>
              </div>
              <button 
                onClick={handleFirmwareUpdate}
                disabled={updating || isUpdated}
                className={`w-full py-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-all mt-auto ${
                  isUpdated 
                    ? 'bg-[#005f41]/10 text-[#005f41] border border-[#005f41]/25 cursor-not-allowed'
                    : 'bg-surface-container hover:bg-outline-variant/30 text-on-surface select-none cursor-pointer border border-outline-variant/50'
                }`}
              >
                <span className="material-symbols-outlined text-base">
                  {updating ? 'hourglass_empty' : isUpdated ? 'check_circle' : 'system_update'}
                </span>
                <span>{updating ? 'Updating...' : isUpdated ? 'Up to date' : 'Update Firmware'}</span>
              </button>
            </section>
          </div>

          {/* 6. PDF Report Generator Card (Column span 8, Row 3) */}
          <div className="lg:col-span-8 flex flex-col">
            <section className="bg-white border border-outline-variant/70 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow h-full flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4 select-none">
                  <h3 className="text-xs font-extrabold text-[#005f41] uppercase tracking-wider flex items-center gap-2.5">
                    <span className="material-symbols-outlined text-primary text-xl">picture_as_pdf</span>
                    PDF Report Generator
                  </h3>
                </div>
                <p className="text-xs text-on-surface-variant leading-relaxed mb-5">
                  Generate a comprehensive offline diagnostic report containing real-time environmental logs, device telemetry baselines, and active air hygiene indices.
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-gray-100 mt-auto">
                <div className="text-xs font-semibold">
                  {data && !scanning ? (
                    <span className="flex items-center gap-1.5 text-emerald-700 font-bold">
                       <span className="w-[6px] h-[6px] bg-emerald-500 rounded-full animate-pulse"></span>
                      Data aktif tersedia ({data.location})
                    </span>
                  ) : (
                    <span className="text-amber-600 font-bold flex items-center gap-1.5">
                      <span className="w-[6px] h-[6px] bg-amber-500 rounded-full"></span>
                      Menggunakan data sensor dasar (Baseline)
                    </span>
                  )}
                </div>
                
                <button
                  onClick={handleDownloadPDF}
                  disabled={scanning}
                  className={`text-xs font-extrabold tracking-wide rounded-xl px-5 py-3 flex items-center justify-center gap-2 border transition-all select-none cursor-pointer ${
                    scanning
                      ? 'bg-gray-50 text-gray-300 border-gray-200 cursor-not-allowed'
                      : 'bg-[#005f41] text-white border-[#005f41] hover:bg-[#004d34] active:scale-[0.98]'
                  }`}
                >
                  <span className="material-symbols-outlined text-sm">picture_as_pdf</span>
                  <span>Unduh PDF Report</span>
                </button>
              </div>
            </section>
          </div>

          {/* 7. Hardware Live Support Banner (Column span 4, Row 3) */}
          <div className="lg:col-span-4 flex flex-col">
            <div 
              onClick={() => setShowSupportChat(true)}
              className="rounded-2xl overflow-hidden relative group cursor-pointer shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-0.5 border border-outline-variant/70 flex flex-col h-full min-h-[140px] justify-center"
            >
              <img 
                alt="Hardware Support background" 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDn1K95EiHNCetYruxt5SUypIugQcFjQMjrndJ0ylqgFUCwft3JSXDXI_r8mAcZr7m_QxefPkfiOit1kc8UIH2GI2p9HS_KTOUPspfSfkkdVUgF4Hz0MnmeRRrs83VSraNquoZhMrBzakxnVsZ_MGP7VHCBOFz4YTtL-UZos2Cl9rmswsukQiUjJ3CsYr1iZlyDHS-nNjGLJpIH7UJZvS0VoO5IwC4NzYxj4zrwEyDXGMK-lr_e66GJoGKgOVlXpN8KClge9vq4dk8"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-primary/95 to-primary/80 flex items-center p-6 h-full">
                <div className="flex items-center space-x-4 text-on-primary">
                  <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-white shrink-0">
                    <span className="material-symbols-outlined text-2xl animate-pulse">support_agent</span>
                  </div>
                  <div>
                    <h4 className="font-extrabold text-sm uppercase tracking-wider text-white">Hardware Live Support</h4>
                    <p className="text-[10px] opacity-90 font-bold text-gray-200 mt-1">Open instant chat with technicians</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Support Chat Dialog */}
      {showSupportChat && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white border border-outline-variant/60 w-full max-w-md rounded-2xl shadow-2xl flex flex-col h-[400px] overflow-hidden">
            <div className="p-4 border-b border-outline-variant/30 flex justify-between items-center bg-primary text-on-primary">
              <div className="flex items-center gap-2.5">
                <span className="material-symbols-outlined">support_agent</span>
                <span className="font-bold text-sm uppercase tracking-wider">Hardware Tech Support</span>
              </div>
              <button 
                onClick={() => setShowSupportChat(false)} 
                className="hover:bg-white/10 p-1.5 rounded-full transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-lg">close</span>
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3.5 custom-scrollbar bg-slate-50/50">
              {chatHistory.map((chat, i) => (
                <div key={i} className={`max-w-[80%] p-3 rounded-2xl leading-relaxed text-xs shadow-sm ${
                  chat.sender === 'user' 
                    ? 'bg-primary text-on-primary self-end rounded-tr-none' 
                    : 'bg-white border border-outline-variant/50 text-on-surface self-start rounded-tl-none'
                }`}>
                  {chat.text}
                </div>
              ))}
            </div>
            <form onSubmit={sendChat} className="p-3 bg-white border-t border-outline-variant/30 flex gap-2">
              <input 
                type="text" 
                value={chatMessage} 
                onChange={e => setChatMessage(e.target.value)} 
                placeholder="Ask support about Node settings..." 
                className="flex-1 bg-surface-container border border-outline-variant/50 rounded-xl px-4 py-2 text-xs focus:ring-1 focus:ring-primary focus:outline-none focus:border-primary text-on-surface"
              />
              <button 
                type="submit" 
                className="bg-primary hover:bg-opacity-90 transition-opacity text-on-primary px-3 rounded-xl flex items-center justify-center cursor-pointer"
              >
                <span className="material-symbols-outlined text-sm">send</span>
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
export default EquipmentSettingsView;
