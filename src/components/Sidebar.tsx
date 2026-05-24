import React from 'react';
import { ActiveView } from '../types';
import { VibeAirLogo } from './VibeAirLogo';

interface SidebarProps {
  activeView: ActiveView;
  setActiveView: (view: ActiveView) => void;
  onNewAnalysis: () => void;
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
}

export function Sidebar({
  activeView,
  setActiveView,
  onNewAnalysis,
  mobileMenuOpen,
  setMobileMenuOpen
}: SidebarProps) {
  
  const menuItems = [
    { id: 'dashboard' as ActiveView, label: 'Dashboard', icon: 'dashboard' },
    { id: 'logs' as ActiveView, label: 'Air Quality Logs', icon: 'analytics' },
    { id: 'insights' as ActiveView, label: 'Health Insights', icon: 'health_and_safety' },
    { id: 'settings' as ActiveView, label: 'Equipment Settings', icon: 'settings_input_component' },
  ];

  const handleNavClick = (viewId: ActiveView) => {
    setActiveView(viewId);
    setMobileMenuOpen(false);
  };

  const sidebarContent = (isMobile: boolean) => (
    <div className="flex flex-col h-full">
      {/* Brand Logo & Title */}
      <div className="mb-8 flex items-center gap-3">
        <VibeAirLogo className="w-10 h-10 shrink-0" />
        <div className={`${isMobile ? 'block' : 'hidden xl:block'} overflow-hidden`}>
          <h1 className="font-extrabold text-[#005f41] text-[17px] tracking-tight leading-none">VibeAir Pro</h1>
          <span className="text-[9px] text-gray-400 font-bold tracking-wider uppercase block mt-1">Precision Intel</span>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="flex-1 space-y-1">
        {menuItems.map((item) => {
          const isActive = activeView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all ${
                isActive
                  ? 'text-primary font-bold bg-secondary-container'
                  : 'text-on-surface-variant hover:bg-surface-container'
              }`}
              title={item.label}
            >
              <span 
                className="material-symbols-outlined text-[22px]"
                style={isActive ? { fontVariationSettings: "'FILL' 1" } : {}}
              >
                {item.icon}
              </span>
              <span className={`text-xs font-extrabold tracking-wider uppercase ${isMobile ? 'block' : 'hidden xl:block'}`}>
                {item.label}
              </span>
            </button>
          );
        })}
      </nav>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar (Wide/Narrow collapsible depending on screen width) */}
      <aside className="hidden lg:flex flex-col h-full py-6 px-4 bg-surface-container-low border-r border-outline-variant w-20 xl:w-64 transition-all duration-300 flex-shrink-0">
        {sidebarContent(false)}
      </aside>
    </>
  );
}
export default Sidebar;
