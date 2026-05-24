import React, { useState } from 'react';
import { HealthAdvice } from '../types';
import { CustomChart } from './CustomChart';

interface HealthInsightsViewProps {
  onUpgradePlan: () => void;
  isUpgraded: boolean;
}

export function HealthInsightsView({ onUpgradePlan, isUpgraded }: HealthInsightsViewProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [purifying, setPurifying] = useState(false);
  const [purified, setPurified] = useState(false);
  const [activeTab, setActiveTab] = useState<'30D' | '90D' | '1Y'>('30D');

  const baseRecommendations: HealthAdvice[] = [
    {
      icon: 'masks',
      title: 'Respiratory',
      desc: 'Outdoor PM2.5 elevated. Avoid long exposure near highways today.',
      statusText: 'Safe',
      statusColor: 'text-emerald-700 bg-emerald-50 border-emerald-100'
    },
    {
      icon: 'schedule',
      title: 'Activity',
      desc: 'Optimal cardio window: 6:00 AM - 9:30 AM. Ozone peaks at 2 PM.',
      progress: 85
    }
  ];

  // Simulating Purifier Boost
  const handlePurifierBoost = () => {
    setPurifying(true);
    setTimeout(() => {
      setPurifying(false);
      setPurified(true);
    }, 1500);
  };

  const filteredRecs = baseRecommendations.filter(rec => 
    rec.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
    rec.desc.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex-1 p-6 lg:p-8 bg-background overflow-y-auto custom-scrollbar">
      <div className="max-w-5xl mx-auto flex flex-col gap-8">
        
        {/* Sub Header & Search (Match top portion) */}
        <div className="flex justify-between items-center flex-wrap gap-4 border-b border-outline-variant/30 pb-6">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight text-primary">Health Insights</h1>
            <p className="text-sm text-on-surface-variant font-medium mt-1">Real-time biological correlation and clinical-grade health metrics.</p>
          </div>
          
          {/* Polished Search input */}
          <div className="flex items-center gap-2.5 bg-white rounded-xl px-4 py-2 border border-outline-variant/50 w-full max-w-xs shadow-sm focus-within:border-primary transition-all duration-200">
            <span className="material-symbols-outlined text-on-surface-variant text-[18px]">search</span>
            <input 
              type="text" 
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              placeholder="Search insights..." 
              className="bg-transparent border-none text-xs w-full focus:outline-none text-on-surface"
            />
          </div>
        </div>

        {/* Top Row: health score & overall impacts */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 leading-tight">
          
          {/* Dominant Health Score card */}
          <section className="lg:col-span-8 bg-white border border-outline-variant/70 rounded-2xl p-6 flex flex-col md:flex-row items-center gap-6 relative overflow-hidden shadow-sm hover:shadow-md transition-shadow">
            <div className="absolute -right-16 -top-16 w-48 h-48 bg-primary/5 rounded-full blur-3xl"></div>
            <div className="flex-1 space-y-3">
              <div className="flex items-center gap-2">
                <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-[10px] font-bold flex items-center gap-1 shadow-sm">
                  <span className="material-symbols-outlined text-xs">verified</span>
                  REAL-TIME AI
                </span>
              </div>
              <h2 className="text-2xl font-bold tracking-tight text-on-surface">Environmental Health Score</h2>
              <p className="text-xs leading-relaxed text-on-surface-variant">
                Your current surroundings are ideal for respiratory health. AI detects no significant triggers for allergies, asthma, or cognitive fatigue in your workspace.
              </p>
            </div>
            
            {/* Visual Circular Gauge with beautiful glow */}
            <div className="relative shrink-0 flex items-center justify-center p-2">
              <div className="absolute inset-0 rounded-full blur-lg opacity-15 bg-primary scale-90"></div>
              <div className="relative shrink-0 flex flex-col items-center justify-center w-28 h-28 border-[5px] border-primary rounded-full bg-white shadow-md shadow-primary/5">
                <span className="text-3xl font-extrabold text-primary leading-none">94</span>
                <span className="text-[9px] font-bold text-primary tracking-widest mt-1">OPTIMAL</span>
              </div>
            </div>
          </section>

          {/* Side stats Column */}
          <div className="lg:col-span-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
            {/* Pollutants card */}
            <div className="bg-white border border-outline-variant/70 rounded-2xl p-4.5 flex items-center justify-between shadow-sm">
              <div>
                <p className="text-[10px] text-on-surface-variant font-bold uppercase tracking-wider">Active Pollutants</p>
                <p className="text-lg font-bold text-on-surface mt-1">None Tracked</p>
              </div>
              <div className="w-9 h-9 rounded-full bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600">
                <span className="material-symbols-outlined text-[18px]">check_circle</span>
              </div>
            </div>

            {/* Daily Dose card */}
            <div className="bg-white border border-outline-variant/70 rounded-2xl p-4.5 flex items-center justify-between shadow-sm">
              <div>
                <p className="text-[10px] text-on-surface-variant font-bold uppercase tracking-wider">Avg. Daily Dose</p>
                <p className="text-lg font-bold text-on-surface mt-1">0.42mg/m³</p>
              </div>
              <div className="w-9 h-9 rounded-full bg-blue-550/10 flex items-center justify-center text-blue-600">
                <span className="material-symbols-outlined text-[18px]">bolt</span>
              </div>
            </div>
          </div>

        </div>

        {/* Recommendations Bento */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {filteredRecs.map((rec, i) => (
            <div key={i} className="bg-white border border-outline-variant/70 rounded-2xl p-5 hover:shadow-md transition-all flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-9 h-9 bg-primary/10 text-primary rounded-xl flex items-center justify-center">
                    <span className="material-symbols-outlined text-lg">{rec.icon}</span>
                  </div>
                  <h4 className="font-bold text-on-surface text-sm">{rec.title}</h4>
                </div>
                <p className="text-xs text-on-surface-variant mb-4 leading-relaxed">{rec.desc}</p>
              </div>
              <div>
                {/* Specific features for Respiratory */}
                {rec.statusText && (
                  <div className={`text-[10px] font-bold px-2.5 py-1 rounded-lg border inline-block uppercase tracking-wider ${rec.statusColor}`}>
                    Status: {rec.statusText}
                  </div>
                )}
                {/* Specific features for Activity progress bar */}
                {rec.progress && (
                  <div className="w-full">
                    <div className="flex justify-between text-[10px] mb-1.5 text-on-surface-variant font-bold uppercase tracking-wider">
                      <span>Safe Window Probability</span>
                      <span>{rec.progress}%</span>
                    </div>
                    <div className="h-1.5 w-full bg-surface-container rounded-full overflow-hidden">
                      <div style={{ width: `${rec.progress}%` }} className="h-full bg-primary rounded-full transition-all duration-1000"></div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}

          {/* Indoor IAQ (Always present with Purifier booster button) */}
          <div className="bg-white border border-outline-variant/70 rounded-2xl p-5 hover:shadow-md transition-all flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <div className="w-9 h-9 bg-primary/10 text-primary rounded-xl flex items-center justify-center">
                  <span className="material-symbols-outlined text-lg">air</span>
                </div>
                <h4 className="font-bold text-on-surface text-sm">Indoor IAQ</h4>
              </div>
              <p className="text-xs text-on-surface-variant mb-4 leading-relaxed">
                {purified ? 'Air purification cycles complete. Room metrics optimized.' : 'CO2 level has reached 900ppm within Office space. Ventilate for 15 min or activate boost.'}
              </p>
            </div>
            <button 
              onClick={handlePurifierBoost}
              disabled={purifying || purified}
              className={`w-full py-2.5 rounded-xl text-xs font-bold transition-all shadow-sm flex items-center justify-center gap-1.5 ${
                purified 
                  ? 'bg-emerald-550/10 text-emerald-700' 
                  : 'bg-surface-container-high hover:bg-outline-variant/30 text-on-surface'
              }`}
            >
              <span className={`material-symbols-outlined text-sm ${purifying ? 'animate-spin' : ''}`}>
                {purified ? 'check_circle' : 'bolt'}
              </span>
              <span>{purifying ? 'BOOSTING...' : purified ? 'OPTIMIZED' : 'PURIFIER BOOST'}</span>
            </button>
          </div>
        </section>

        {/* Bottom Section: Trend Analysis */}
        <section className="bg-white border border-outline-variant/70 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
            <div>
              <h3 className="text-lg font-bold text-on-surface tracking-tight leading-tight">Long-term Trend Correlation</h3>
              <p className="text-xs text-on-surface-variant mt-0.5">Correlation of ambient air hygiene against sleep and allergy risk indices.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Sleep Quality */}
            <div className="space-y-4">
              <div className="flex justify-between items-center flex-wrap gap-2">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary text-xl">bedtime</span>
                  <span className="font-bold text-sm text-on-surface">Sleep Quality Impact</span>
                </div>
                <span className="text-emerald-600 font-bold text-xs">+12% vs last month</span>
              </div>
              
              {/* Progress bars */}
              <div className="space-y-3.5">
                <div>
                  <div className="flex justify-between text-xs mb-1.5 text-on-surface-variant">
                    <span>Deep Sleep Continuity (stability cycle)</span>
                    <span className="font-bold text-on-surface">88%</span>
                  </div>
                  <div className="h-1.5 w-full bg-surface-container rounded-full overflow-hidden">
                    <div className="bg-primary h-full w-[88%] rounded-full transition-all duration-1000"></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-xs mb-1.5 text-on-surface-variant font-medium">
                    <span>Respiratory Stability</span>
                    <span className="font-bold text-on-surface">94%</span>
                  </div>
                  <div className="h-1.5 w-full bg-surface-container rounded-full overflow-hidden">
                    <div className="bg-primary h-full w-[94%] rounded-full transition-all duration-1000"></div>
                  </div>
                </div>
              </div>
              <div className="bg-primary/5 p-4 rounded-xl border-l-4 border-primary text-xs italic text-on-surface-variant leading-relaxed">
                "Sleep hygiene and deep cycles surged right after indoor particulate VOC emissions stabilized below 150ppb."
              </div>
            </div>

            {/* Allergy Chart */}
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-tertiary text-xl">coronavirus</span>
                  <span className="font-bold text-sm text-on-surface">Irritation Risk Index</span>
                </div>
                <span className="text-on-surface-variant text-[11px] font-bold uppercase tracking-wider">Low Threshold</span>
              </div>
              {/* SVG/Custom rendered bar chart */}
              <div className="h-32">
                <CustomChart type="risk" />
              </div>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
}
export default HealthInsightsView;
