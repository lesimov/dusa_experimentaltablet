// TODO: Aşağıdaki görseller Figma'dan alınmalı:
// - fccad9710db7c4d0f5e84dfa338c97d2dd740054.png (LSPD Logo - büyük)
// - 733aede306145c33a09007acfb0659813cc84763.png (Logo image)
// Şimdilik placeholder kullanılıyor

import { Home, Database, Flag, FileText, Gavel, Shield, Users, FileSpreadsheet, Settings, Sun, Moon, ChevronDown, UserCircle, Car, Building, UsersRound, MapPin } from 'lucide-react';
import { useState, useEffect } from 'react';
import type { Tab } from '../App';

// Placeholder - gerçek logo ile değiştirilecek
const image_fccad9710db7c4d0f5e84dfa338c97d2dd740054 = '';

interface SidebarProps {
  onTabOpen: (tab: Tab) => void;
  activeTab: string;
}

const menuItems = [
  { id: 'dashboard', name: 'Dashboard', icon: Home, hasSubmenu: false },
  { 
    id: 'database', 
    name: 'Veritabanı', 
    icon: Database, 
    hasSubmenu: true,
    submenuItems: [
      { id: 'database-citizens', name: 'Vatandaş Verileri', icon: UserCircle },
      { id: 'database-vehicles', name: 'Araç Verileri', icon: Car },
      { id: 'database-prison', name: 'Hapis Verileri', icon: Building }
    ]
  },
  { 
    id: 'dispatch', 
    name: 'Dispatch', 
    icon: Flag, 
    hasSubmenu: true,
    submenuItems: [
      { id: 'dispatch-units', name: 'Unit (Patrols)', icon: UsersRound },
      { id: 'dispatch-map', name: 'Live Map', icon: MapPin }
    ]
  },
  { id: 'reports', name: 'Raporlar', icon: FileText, hasSubmenu: true },
  { id: 'penalties', name: 'Cezalar', icon: Gavel, hasSubmenu: false },
  { id: 'weapons', name: 'Silahlar', icon: Shield, hasSubmenu: false },
  { id: 'employees', name: 'Çalışanlar', icon: Users, hasSubmenu: false },
  { id: 'excel', name: 'Excel', icon: FileSpreadsheet, hasSubmenu: false },
];

export default function Sidebar({ onTabOpen, activeTab }: SidebarProps) {
  const [darkMode, setDarkMode] = useState(false);
  const [expandedMenu, setExpandedMenu] = useState<string | null>('database');

  useEffect(() => {
    // Sync with document dark mode
    const isDarkMode = document.documentElement.classList.contains('dark');
    setDarkMode(isDarkMode);
  }, []);

  const toggleDarkMode = () => {
    const newMode = !darkMode;
    setDarkMode(newMode);
    
    if (newMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  const handleMenuClick = (item: typeof menuItems[0]) => {
    if (item.hasSubmenu) {
      setExpandedMenu(expandedMenu === item.id ? null : item.id);
    } else {
      onTabOpen({
        id: item.id,
        name: item.name,
        icon: item.id,
        component: item.id
      });
    }
  };

  const handleSubmenuClick = (parentId: string, subItem: any) => {
    // Each submenu item opens its own tab
    onTabOpen({
      id: subItem.id,
      name: subItem.name,
      icon: parentId,
      component: subItem.id
    });
  };

  return (
    <div className="w-[273px] bg-[var(--police-sidebar-bg)] rounded-tr-[26px] rounded-br-[26px] shadow-[6px_0px_50px_-10px_rgba(0,0,0,0.25)] flex flex-col">
      {/* Logo */}
      <div className="flex items-center justify-center py-6">
        <img src={image_fccad9710db7c4d0f5e84dfa338c97d2dd740054} alt="Los Santos Police Department" className="w-[150px] h-[150px]" />
      </div>

      {/* Menu Items */}
      <nav className="flex-1 px-4 space-y-2 overflow-y-auto">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          const isExpanded = expandedMenu === item.id;
          
          return (
            <div key={item.id}>
              <button
                onClick={() => handleMenuClick(item)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all ${
                  isActive && !item.hasSubmenu
                    ? 'bg-[var(--police-sidebar-active)] text-[var(--police-text-primary)] shadow-sm' 
                    : isExpanded
                    ? 'bg-[var(--police-sidebar-active)] text-[var(--police-text-primary)] shadow-sm'
                    : 'bg-[var(--police-sidebar-bg)] text-[var(--police-text-primary)] hover:bg-[var(--police-sidebar-hover)]'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="font-semibold text-sm tracking-tight flex-1 text-left">
                  {item.name}
                </span>
                {item.hasSubmenu && (
                  <ChevronDown 
                    className={`w-5 h-5 transition-transform ${
                      isExpanded ? 'rotate-180' : ''
                    }`}
                  />
                )}
              </button>
              
              {/* Submenu */}
              {item.hasSubmenu && item.submenuItems && isExpanded && (
                <div className="ml-4 mt-1 space-y-1">
                  {item.submenuItems.map((subItem) => {
                    const SubIcon = subItem.icon;
                    return (
                      <button
                        key={subItem.id}
                        onClick={() => handleSubmenuClick(item.id, subItem)}
                        className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-[var(--police-text-primary)] hover:bg-[var(--police-sidebar-hover)] transition-all"
                      >
                        <SubIcon className="w-4 h-4" />
                        <span className="font-medium text-sm tracking-tight text-left">
                          {subItem.name}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </nav>

      {/* Bottom Controls */}
      <div className="p-4 flex items-center justify-between">
        {/* Settings Button - Left */}
        <button className="w-10 h-10 bg-[var(--police-card-bg)] rounded-full shadow-md border border-[var(--police-border)] flex items-center justify-center hover:bg-[var(--police-sidebar-hover)] transition-colors">
          <Settings className="w-5 h-5 text-[var(--police-text-primary)]" />
        </button>

        {/* Theme Toggle - Right */}
        <div className="bg-[var(--police-card-bg)] rounded-full shadow-md border border-[var(--police-border)] p-1 flex items-center relative">
          <div 
            className={`absolute w-[29px] h-[29px] bg-white dark:bg-gray-700 rounded-full shadow-lg transition-transform duration-300 ${
              darkMode ? 'translate-x-[29px]' : 'translate-x-0'
            }`}
          />
          <button
            onClick={() => toggleDarkMode()}
            className={`w-[29px] h-[29px] rounded-full flex items-center justify-center z-10 transition-colors ${
              !darkMode ? 'text-yellow-500' : 'text-gray-400'
            }`}
          >
            <Sun className="w-4 h-4" />
          </button>
          <button
            onClick={() => toggleDarkMode()}
            className={`w-[29px] h-[29px] rounded-full flex items-center justify-center z-10 transition-colors ${
              darkMode ? 'text-blue-400' : 'text-gray-400'
            }`}
          >
            <Moon className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}