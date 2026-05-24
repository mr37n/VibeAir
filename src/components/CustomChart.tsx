import React, { useState } from 'react';
import { AirQualityStatus } from '../types';

interface WeeklyDataPoint {
  day: string;
  aqi: number;
  pm25: number;
}

interface CustomChartProps {
  type: 'weekly' | 'risk';
}

export function CustomChart({ type }: CustomChartProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  // Weekly data
  const weeklyData: WeeklyDataPoint[] = [
    { day: 'Sen', aqi: 42, pm25: 12.5 },
    { day: 'Sel', aqi: 52, pm25: 15.2 },
    { day: 'Rab', aqi: 30, pm25: 8.4 },
    { day: 'Kam', aqi: 90, pm25: 28.1 },
    { day: 'Jum', aqi: 45, pm25: 14.3 },
    { day: 'Sab', aqi: 62, pm25: 19.8 },
    { day: 'Min', aqi: 28, pm25: 7.2 },
  ];

  // Risk data over 8 mock elements (from 30 days ago to today)
  const riskIndexData = [
    { label: '30 Days Ago', value: 40 },
    { label: '25 Days Ago', value: 35 },
    { label: '20 Days Ago', value: 60 },
    { label: '15 Days Ago', value: 25 },
    { label: '10 Days Ago', value: 15 },
    { label: '5 Days Ago', value: 10 },
    { label: '2 Days Ago', value: 8 },
    { label: 'Today', value: 12 },
  ];

  if (type === 'weekly') {
    return (
      <div className="w-full h-full flex flex-col justify-between">
        {/* Legend */}
        <div className="flex gap-4 mb-3 text-[10px] uppercase tracking-wider font-bold text-on-surface-variant justify-end">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#0d5c3a] inline-block"></span>
            <span>AQI</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#cbdcf0] inline-block"></span>
            <span>PM2.5</span>
          </div>
        </div>

        <div className="flex-1 h-64 flex items-end justify-between gap-2 px-1 relative">
          {weeklyData.map((data, index) => {
            // Scale values elegantly
            // Max AQI displayed as ~85% of chart height
            const aqiHeight = Math.min(85, Math.max(15, (data.aqi / 110) * 85));
            // Max PM2.5 displayed elegantly
            const pm25Height = Math.min(95, Math.max(20, (data.pm25 / 30) * 95));

            return (
              <div 
                key={data.day} 
                className="flex-1 flex flex-col items-center gap-2 group h-full justify-end relative cursor-pointer"
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                {/* Tooltip */}
                {hoveredIndex === index && (
                  <div className="absolute -top-14 bg-slate-900 border border-slate-800 text-white p-2.5 rounded-lg text-[10px] whitespace-nowrap z-35 shadow-xl transition-all duration-200">
                    <p className="font-bold border-b border-white/15 pb-1 mb-1 text-emerald-400 text-center">{data.day}</p>
                    <p className="flex justify-between gap-2 pb-0.5">AQI: <span className="font-bold text-emerald-400">{data.aqi}</span></p>
                    <p className="flex justify-between gap-2">PM2.5: <span className="font-bold text-sky-300">{data.pm25} µg/m³</span></p>
                  </div>
                )}

                {/* Overlapping double bar */}
                <div className="w-full h-[85%] flex items-end justify-center relative min-h-[140px]">
                  {/* PM2.5 Bar (Back/Blue) */}
                  <div 
                    style={{ height: `${pm25Height}%` }} 
                    className="absolute w-3.5 bg-[#cbdcf0] rounded-sm transition-all duration-700"
                  />
                  {/* AQI Bar (Front/Green) */}
                  <div 
                    style={{ height: `${aqiHeight}%` }} 
                    className="absolute w-3.5 bg-[#0d5c3a] rounded-sm transition-all duration-700 z-10"
                  />
                </div>
                <span className="text-[10px] text-gray-500 font-medium capitalize select-none mt-1">{data.day}</span>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // Risk bar chart
  return (
    <div className="w-full flex flex-col">
      <div className="h-32 flex items-end gap-2 px-1 relative">
        {riskIndexData.map((data, index) => {
          const heightPercent = data.value;
          // Colors transition from pale green to dark green
          let barColor = 'bg-primary/20';
          if (index > 2 && index < 5) barColor = 'bg-primary/40';
          else if (index >= 5 && index < 7) barColor = 'bg-primary/70';
          else if (index === 7) barColor = 'bg-primary';

          return (
            <div
              key={index}
              className="flex-1 flex flex-col h-full justify-end relative cursor-pointer group"
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              {/* Tooltip */}
              {hoveredIndex === index && (
                <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-inverse-surface text-inverse-on-surface px-2 py-0.5 rounded text-[10px] whitespace-nowrap z-30 shadow-md">
                  {data.label}: {data.value}%
                </div>
              )}

              <div
                style={{ height: `${heightPercent}%` }}
                className={`w-full rounded-t-sm hover:bg-primary transition-colors ${barColor}`}
              />
            </div>
          );
        })}
      </div>
      <div className="flex justify-between text-[10px] uppercase font-bold text-on-surface-variant pt-2 border-t border-outline-variant mt-2">
        <span>30 Days ago</span>
        <span>Today</span>
      </div>
    </div>
  );
}
