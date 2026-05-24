import React, { useRef, useState } from 'react';
import { AirQualityData, HardwareDevice } from '../types';

interface DashboardViewProps {
  data: AirQualityData | null;
  devices: HardwareDevice[];
  onScan: () => void;
  scanning: boolean;
  activeView: string;
  setActiveView: (view: any) => void;
}

export function DashboardView({
  data,
  onScan,
  scanning,
}: DashboardViewProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [dragActive, setDragActive] = useState(false);
  const [selectedFileName, setSelectedFileName] = useState<string | null>(null);
  const [imagePreviewUrl, setImagePreviewUrl] = useState<string | null>(null);

  const handleBoxClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setSelectedFileName(file.name);
      
      // Revoke old object URL if exists to prevent memory leaks
      if (imagePreviewUrl) {
        URL.revokeObjectURL(imagePreviewUrl);
      }
      
      const objectUrl = URL.createObjectURL(file);
      setImagePreviewUrl(objectUrl);
      onScan();
    }
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      setSelectedFileName(file.name);
      
      // Revoke old object URL if exists
      if (imagePreviewUrl) {
        URL.revokeObjectURL(imagePreviewUrl);
      }
      
      const objectUrl = URL.createObjectURL(file);
      setImagePreviewUrl(objectUrl);
      onScan();
    }
  };

  // Helper values for polling/displaying live variables when data is loaded
  const displayAqi = scanning ? '--' : (data ? data.aqi : '--');
  const displayStatus = scanning ? 'Scanning Sensors...' : (data ? data.status : 'Waiting for Scan');
  const displayLocation = scanning ? 'Locating...' : (data ? data.location : 'Unknown');
  const displayCoords = scanning 
    ? '-- , --' 
    : (data ? `${data.coordinates.lat.toFixed(4)} , ${data.coordinates.lon.toFixed(4)}` : '-- , --');

  // Helper values for individual metrics
  const displayPm25 = scanning ? '--' : (data ? `${data.components.pm2_5} µg/m³` : '-');
  const displayPm10 = scanning ? '--' : (data ? `${data.components.pm10} µg/m³` : '-');
  const displayCo = scanning ? '--' : (data ? `${(data.components.co / 100).toFixed(1)} mg/m³` : '-');
  const displayNo2 = scanning ? '--' : (data ? `${data.components.no2} ppb` : '-');
  const displayO3 = scanning ? '--' : (data ? `${data.components.o3} ppb` : '-');

  // Dynamic status color for the center circle dot
  let statusColorClass = 'bg-[#8c9ba5]'; // Default waiting/offline
  if (scanning) {
    statusColorClass = 'bg-amber-400 animate-ping';
  } else if (data) {
    if (data.status === 'GOOD') statusColorClass = 'bg-[#005f41]';
    else if (data.status === 'MODERATE') statusColorClass = 'bg-[#b06000]';
    else if (data.status === 'HAZARDOUS') statusColorClass = 'bg-[#c5221f]';
  }



  return (
    <div className="flex-grow p-6 bg-[#f4f7f6] overflow-y-auto custom-scrollbar flex flex-col h-full min-h-0">
      <div className="max-w-7xl mx-auto w-full flex flex-col min-h-0">
        
        {/* Top Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 items-stretch">
                {/* Column 1: Visual Input Card */}
          <div className="lg:col-span-6 flex">
            <div className="bg-white rounded-2xl border border-gray-100 p-8 flex flex-col justify-between flex-1 shadow-sm min-h-[460px]">
              <div className="flex items-center justify-between">
                <h4 className="text-[10px] font-extrabold text-[#005f41] uppercase tracking-widest">VISUAL INPUT</h4>
              </div>

              {/* Hidden file input always available */}
              <input 
                type="file" 
                ref={fileInputRef} 
                onChange={handleFileChange} 
                accept="image/*" 
                className="hidden" 
              />
              
              {imagePreviewUrl ? (
                <div className="relative rounded-2xl overflow-hidden mt-4 flex-grow border border-gray-200 bg-gray-50 flex items-center justify-center min-h-[220px]">
                  <img 
                    src={imagePreviewUrl} 
                    alt="Outdoor visual preview" 
                    className="absolute inset-0 w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  {/* Glassmorphism control panel at bottom */}
                  <div className="absolute bottom-3 left-3 right-3 bg-white/95 backdrop-blur-sm rounded-xl p-3 border border-white/20 flex items-center justify-between shadow-lg">
                    <div className="flex items-center gap-2 overflow-hidden pr-2">
                      <span className="material-symbols-outlined text-emerald-800 text-lg">image</span>
                      <p className="text-xs font-bold text-emerald-950 truncate max-w-[140px] sm:max-w-[200px]">
                        {selectedFileName}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          handleBoxClick();
                        }}
                        className="py-1.5 px-2.5 bg-[#005f41] text-white rounded-lg text-xs font-bold flex items-center gap-1 hover:bg-[#004d34] active:scale-[0.98] transition-all cursor-pointer"
                        title="Ganti Foto"
                      >
                        <span className="material-symbols-outlined text-xs">cached</span>
                        <span>Replace</span>
                      </button>
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          setImagePreviewUrl(null);
                          setSelectedFileName(null);
                        }}
                        className="py-1.5 px-2.5 bg-red-50 hover:bg-red-100 text-red-600 rounded-lg text-xs font-bold flex items-center gap-1 transition-all cursor-pointer"
                        title="Hapus Foto"
                      >
                        <span className="material-symbols-outlined text-xs">delete</span>
                        <span>Delete</span>
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <div
                  onClick={handleBoxClick}
                  onDragEnter={handleDrag}
                  onDragOver={handleDrag}
                  onDragLeave={handleDrag}
                  onDrop={handleDrop}
                  className={`border-2 border-dashed rounded-2xl p-8 flex flex-col items-center justify-center cursor-pointer text-center bg-[#fafafa]/50 transition-all duration-300 mt-4 flex-grow ${
                    dragActive 
                      ? 'border-[#005f41] bg-[#005f41]/5' 
                      : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50/60'
                  }`}
                >
                  <span className="material-symbols-outlined text-gray-400 text-5xl mb-4 select-none">
                    photo_camera
                  </span>
                  
                  <span className="text-sm text-gray-500 font-bold select-none leading-relaxed">
                    Drag and drop or click to upload outdoor images
                  </span>
                  <span className="text-xs text-gray-500 font-bold select-none mt-1">
                    Supports JPG, PNG formats up to 5MB
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Column 2: Initialization & Air Quality Index */}
          <div className="lg:col-span-3 grid grid-cols-2 gap-4 md:flex md:flex-col md:gap-6">
            
            {/* Initialization Card */}
            <div className="bg-white rounded-2xl border border-gray-100 p-4 sm:p-6 flex flex-col justify-between flex-1 shadow-sm min-h-[170px] sm:min-h-[190px]">
              <div>
                <h4 className="text-[10px] font-extrabold text-[#005f41] uppercase tracking-widest">INITIALIZATION</h4>
                <p className="text-[11px] sm:text-xs text-gray-600 font-medium leading-relaxed mt-2 sm:mt-3">
                  Start environmental scanning to receive real-time metrics and AI-driven recommendations.
                </p>
              </div>
              <button
                onClick={onScan}
                disabled={scanning}
                className={`w-full py-2.5 sm:py-3 px-3 sm:px-4 rounded-xl text-xs font-bold transition-all duration-300 flex items-center justify-center gap-2 mt-3 sm:mt-4 cursor-pointer select-none ${
                  scanning
                    ? 'bg-[#005f41]/75 text-white/90 cursor-wait'
                    : 'bg-[#005f41] text-white hover:bg-[#004d34] active:scale-[0.98] shadow-sm hover:shadow'
                }`}
              >
                <span className={`material-symbols-outlined text-base ${scanning ? 'animate-spin' : ''}`}>
                  sync
                </span>
                <span>{scanning ? 'Sensing...' : 'Scan'}</span>
              </button>
            </div>

            {/* Pure Air Quality Index Card */}
            <div className="bg-white rounded-2xl border border-gray-100 p-4 sm:p-6 flex flex-col justify-between items-center text-center flex-1 shadow-sm relative min-h-[170px] sm:min-h-[190px]">
              
              {/* Dynamic Status Indicator Dot at Top center */}
              <div className="flex flex-col items-center">
                <div className={`w-2.5 h-2.5 rounded-full transition-all duration-500 ${statusColorClass}`} />
                <h4 className="text-[10px] font-extrabold text-[#005f41] uppercase tracking-widest mt-2">
                  AIR QUALITY INDEX
                </h4>
              </div>

              {/* Huge index text */}
              <div className="my-auto flex flex-col items-center justify-center">
                <span className={`text-4xl sm:text-6xl font-black tracking-tighter select-none font-sans mt-1 sm:mt-2 mb-0.5 sm:mb-1 transition-all ${
                  scanning ? 'text-amber-500 animate-pulse' : (data ? 'text-gray-800' : 'text-gray-500')
                }`}>
                  {displayAqi}
                </span>
                
                <span className={`text-[10px] sm:text-[11px] font-extrabold uppercase tracking-wider select-none ${
                  scanning 
                    ? 'text-amber-850 animate-pulse' 
                    : (data 
                        ? (data.status === 'GOOD' ? 'text-[#005f41]' : data.status === 'MODERATE' ? 'text-[#b06000]' : 'text-[#c5221f]')
                        : 'text-gray-500')
                }`}>
                  {displayStatus}
                </span>
              </div>

              {/* Bottom location and coordinates panel */}
              <div className="w-full pt-3 sm:pt-4 border-t border-gray-100 mt-2">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-center sm:text-left">
                  <div>
                    <span className="text-[8px] sm:text-[9px] uppercase font-extrabold text-gray-500 tracking-wider">Location</span>
                    <p className="text-[10px] sm:text-[11px] font-extrabold text-[#005f41] mt-0.5 truncate">
                      {displayLocation}
                    </p>
                  </div>
                  <div className="text-center sm:text-right hidden sm:block">
                    <span className="text-[8px] sm:text-[9px] uppercase font-extrabold text-gray-500 tracking-wider">Coordinates</span>
                    <p className="text-[10px] sm:text-[11px] font-extrabold text-[#005f41] mt-0.5 font-sans truncate">
                      {displayCoords}
                    </p>
                  </div>
                </div>
              </div>

            </div>

          </div>

          {/* Column 3: Pollutant Data list card */}
          <div className="lg:col-span-3 flex">
            <div className="bg-white rounded-2xl border border-gray-100 p-6 flex flex-col justify-between flex-1 shadow-sm min-h-[460px]">
              
              <div>
                <h4 className="text-[10px] font-extrabold text-[#005f41] uppercase tracking-widest mb-4">
                  POLLUTANT DATA
                </h4>
                
                {/* Pollutant Table rows */}
                <div className="divide-y divide-gray-100/80">
                  <div className="flex justify-between items-center py-3.5">
                    <span className="text-xs font-bold text-[#083c2f] tracking-tight">PM 2.5</span>
                    <span className="text-xs font-black text-gray-800 font-sans">{displayPm25}</span>
                  </div>
                  <div className="flex justify-between items-center py-3.5">
                    <span className="text-xs font-bold text-[#083c2f] tracking-tight">PM 10</span>
                    <span className="text-xs font-black text-gray-800 font-sans">{displayPm10}</span>
                  </div>
                  <div className="flex justify-between items-center py-3.5">
                    <span className="text-xs font-bold text-[#083c2f] tracking-tight">CO</span>
                    <span className="text-xs font-black text-gray-800 font-sans">{displayCo}</span>
                  </div>
                  <div className="flex justify-between items-center py-3.5">
                    <span className="text-xs font-bold text-[#083c2f] tracking-tight">NO2</span>
                    <span className="text-xs font-black text-gray-800 font-sans">{displayNo2}</span>
                  </div>
                  <div className="flex justify-between items-center py-3.5">
                    <span className="text-xs font-bold text-[#083c2f] tracking-tight">O3</span>
                    <span className="text-xs font-black text-gray-800 font-sans">{displayO3}</span>
                  </div>
                </div>
              </div>

              {/* bottom description */}
              <div className="border-t border-gray-100 pt-3 mt-4">
                <p className="text-[9px] text-gray-500 font-medium italic leading-snug">
                  Data refreshed via local sensing station triangulation.
                </p>
              </div>

            </div>
          </div>

        </div>

      </div>
    </div>
  );
}

export default DashboardView;
