import React, { useState } from 'react';
import { AirQualityLog, AirQualityStatus } from '../types';
import { CustomChart } from './CustomChart';

interface AirQualityLogsViewProps {
  logs: AirQualityLog[];
  setLogs: React.Dispatch<React.SetStateAction<AirQualityLog[]>>;
}

export function AirQualityLogsView({ logs, setLogs }: AirQualityLogsViewProps) {
  const [filter, setFilter] = useState<AirQualityStatus | 'ALL'>('ALL');
  const [sortKey, setSortKey] = useState<'timestamp' | 'aqi' | 'pm25'>('timestamp');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');

  // Load more simulator
  const handleLoadMore = () => {
    const hoursAgo = logs.length * 2;
    const dateObj = new Date();
    dateObj.setHours(dateObj.getHours() - hoursAgo);
    
    const moreLogs: AirQualityLog[] = [
      {
        id: `log-${logs.length + 1}`,
        timestamp: `18 Nov, ${String(dateObj.getHours()).padStart(2, '0')}:00`,
        aqi: Math.floor(Math.random() * 45) + 20,
        status: 'GOOD',
        pm25: 11.4
      },
      {
        id: `log-${logs.length + 2}`,
        timestamp: `18 Nov, ${String((dateObj.getHours() + 22) % 24).padStart(2, '0')}:00`,
        aqi: Math.floor(Math.random() * 125) + 30,
        status: 'MODERATE',
        pm25: 35.8
      }
    ];
    setLogs(prev => [...prev, ...moreLogs]);
  };

  // Status Classes helper
  const getStatusBadge = (status: AirQualityStatus) => {
    switch (status) {
      case 'GOOD':
        return <span className="px-3 py-1 bg-[#ecf7ed] text-[#005f41] text-[10px] tracking-wide rounded-full border border-[#d3ecd5]/60 font-bold uppercase">GOOD</span>;
      case 'MODERATE':
        return <span className="px-3 py-1 bg-[#fef7e0] text-[#b06000] text-[10px] tracking-wide rounded-full border border-[#fde7a9]/60 font-bold uppercase">MODERATE</span>;
      case 'HAZARDOUS':
        return <span className="px-3 py-1 bg-[#fce8e6] text-[#c5221f] text-[10px] tracking-wide rounded-full border border-[#fad3cf]/60 font-bold uppercase">HAZARD</span>;
    }
  };

  // Toggle sort order or key
  const handleSort = (key: 'timestamp' | 'aqi' | 'pm25') => {
    if (sortKey === key) {
      setSortOrder(prev => prev === 'asc' ? 'desc' : 'asc');
    } else {
      setSortKey(key);
      setSortOrder('desc');
    }
  };

  // Helper to parse dates like "Hari ini, 08:00" or "Kemarin, 14:00" or "20 Nov, 09:30"
  const parseLogTime = (t: string): number => {
    const now = new Date();
    const parts = t.split(', ');
    const label = parts[0];
    const timeStr = parts[1] || '00:00';
    const [hrs, mins] = timeStr.split(':').map(Number);
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate(), hrs || 0, mins || 0, 0, 0);

    if (label === 'Hari ini') {
      return d.getTime();
    } else if (label === 'Kemarin') {
      d.setDate(d.getDate() - 1);
      return d.getTime();
    } else if (label.toLowerCase().startsWith('sensing scan')) {
      return d.getTime();
    } else {
      // e.g. "20 Nov"
      const match = label.match(/^(\d+)\s+([A-Za-z]+)/);
      if (match) {
        const dayNum = parseInt(match[1], 10);
        const monthStr = match[2];
        const monthIndexes: Record<string, number> = {
          'Jan': 0, 'Feb': 1, 'Mar': 2, 'Apr': 3, 'May': 4, 'Jun': 5,
          'Jul': 6, 'Aug': 7, 'Sep': 8, 'Oct': 9, 'Nov': 10, 'Dec': 11
        };
        const monthIdx = monthIndexes[monthStr] !== undefined ? monthIndexes[monthStr] : 10;
        const targetDate = new Date(now.getFullYear(), monthIdx, dayNum, hrs || 0, mins || 0, 0, 0);
        return targetDate.getTime();
      }
    }
    return now.getTime();
  };

  // Filter and sort computation
  const processedLogs = logs
    .filter(log => filter === 'ALL' || log.status === filter)
    .sort((a, b) => {
      if (sortKey === 'timestamp') {
        const timeA = parseLogTime(a.timestamp);
        const timeB = parseLogTime(b.timestamp);
        return sortOrder === 'asc' ? timeA - timeB : timeB - timeA;
      }
      
      let valA: any = a[sortKey];
      let valB: any = b[sortKey];
      return sortOrder === 'asc' ? valA - valB : valB - valA;
    });

  return (
    <div className="flex-grow p-6 bg-[#f4f7f6] overflow-hidden flex flex-col h-full min-h-0">
      <div className="max-w-7xl mx-auto w-full h-full flex flex-col min-h-0">
        
        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-full min-h-0 items-stretch">
          
          {/* Left Column: Weekly Chart & Current Status Banner */}
          <div className="lg:col-span-5 flex flex-col gap-6 h-full min-h-0">
            
            {/* Weekly Histology Card */}
            <div className="bg-white rounded-2xl border border-gray-100 p-6 flex flex-col flex-1 shadow-sm">
              <div className="mb-6">
                <h3 className="text-xl font-bold text-[#083c2f] tracking-tight">Riwayat Mingguan</h3>
                <p className="text-xs text-gray-500 font-medium">Tren AQI &amp; PM2.5</p>
              </div>
              <div className="flex-grow min-h-[220px] h-full w-full">
                <CustomChart type="weekly" />
              </div>
            </div>

            {/* Current Status banner */}
            <div className="bg-[#e6f4ea] border border-emerald-100/40 rounded-2xl p-5 flex items-start gap-4 flex-shrink-0 shadow-sm">
              <span className="material-symbols-outlined text-[#005f41] text-2xl shrink-0 mt-0.5">info</span>
              <div>
                <h4 className="font-bold text-[#005f41] text-sm tracking-tight">Status Saat Ini</h4>
                <p className="text-xs text-[#0a382d] leading-relaxed mt-1 font-medium">Jakarta Central: Kualitas udara Baik (AQI 42). Tidak perlu tindakan khusus.</p>
              </div>
            </div>

          </div>

          {/* Right Column: Detailed Logs list */}
          <div className="lg:col-span-7 flex flex-col h-full min-h-0">
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm flex flex-col h-full overflow-hidden">
              
              <div className="p-5 px-6 border-b border-gray-100 flex justify-between items-center bg-white flex-shrink-0">
                <h3 className="text-lg font-bold text-[#0a3c30] tracking-tight">Log Terperinci</h3>
                <span className="material-symbols-outlined text-gray-400 hover:text-primary cursor-pointer select-none">tune</span>
              </div>

              {/* Table list */}
              <div className="flex-grow overflow-y-auto custom-scrollbar min-h-0">
                <table className="w-full text-left border-collapse table-fixed min-w-[400px]">
                  <thead className="bg-[#f4f7f6] sticky top-0 z-15 text-xs text-slate-500 font-semibold tracking-wide border-b border-gray-100">
                    <tr>
                      <th 
                        onClick={() => handleSort('timestamp')}
                        className="p-4 px-6 w-[35%] cursor-pointer select-none hover:text-[#005f41] transition-colors text-left"
                      >
                        Waktu {sortKey === 'timestamp' ? (sortOrder === 'asc' ? '▲' : '▼') : ''}
                      </th>
                      <th 
                        onClick={() => handleSort('aqi')}
                        className="p-4 w-[18%] cursor-pointer select-none hover:text-[#005f41] transition-colors text-center"
                      >
                        AQI {sortKey === 'aqi' ? (sortOrder === 'asc' ? '▲' : '▼') : ''}
                      </th>
                      <th className="p-4 w-[23%] text-left">Status</th>
                      <th 
                        onClick={() => handleSort('pm25')}
                        className="p-4 px-6 w-[24%] cursor-pointer select-none hover:text-[#005f41] transition-colors text-left"
                      >
                        PM2.5 {sortKey === 'pm25' ? (sortOrder === 'asc' ? '▲' : '▼') : ''}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="text-gray-600 divide-y divide-gray-105 text-xs">
                    {processedLogs.length > 0 ? (
                      processedLogs.map(log => {
                        // Dynamically color actual AQI text matching the visual mockup:
                        // Green value for Good, Orange/Yellow for Moderate, Red for Hazardous
                        let aqiColor = 'text-emerald-700 font-extrabold';
                        if (log.status === 'MODERATE') aqiColor = 'text-[#b06000] font-extrabold';
                        else if (log.status === 'HAZARDOUS') aqiColor = 'text-red-500 font-extrabold';

                        return (
                          <tr key={log.id} className="hover:bg-slate-50/50 transition-colors">
                            <td className="p-4 px-6 font-medium whitespace-nowrap text-gray-700">{log.timestamp}</td>
                            <td className={`p-4 text-center ${aqiColor}`}>{log.aqi}</td>
                            <td className="p-4">{getStatusBadge(log.status)}</td>
                            <td className="p-4 px-6 font-medium text-gray-600 font-sans">{log.pm25} µg/m³</td>
                          </tr>
                        );
                      })
                    ) : (
                      <tr>
                        <td colSpan={4} className="p-8 text-center text-gray-400 italic">
                          Tidak ada log yang cocok dengan filter.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              {/* Load more centered bottom block */}
              <div className="p-4 border-t border-gray-100 text-center bg-[#f4f7f6]/80 flex items-center justify-center flex-shrink-0">
                <button 
                  onClick={handleLoadMore}
                  className="text-gray-600 hover:text-[#005f41] text-xs font-bold transition-all py-1 px-4 cursor-pointer"
                >
                  Muat Lebih Banyak
                </button>
              </div>

            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
export default AirQualityLogsView;
