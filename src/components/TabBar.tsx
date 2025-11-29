import { Home, Database, Flag, FileText, X } from 'lucide-react';
import type { Tab } from '../App';

interface TabBarProps {
  tabs: Tab[];
  activeTab: string;
  onTabChange: (tabId: string) => void;
  onTabClose: (tabId: string) => void;
}

const iconMap: Record<string, any> = {
  dashboard: Home,
  database: Database,
  dispatch: Flag,
  reports: FileText,
};

export default function TabBar({ tabs, activeTab, onTabChange, onTabClose }: TabBarProps) {
  return (
    <div className="flex gap-0">
      {tabs.map((tab) => {
        const Icon = iconMap[tab.icon] || Home;
        const isActive = activeTab === tab.id;
        
        return (
          <div
            key={tab.id}
            className="relative"
          >
            {/* Active indicator line */}
            {isActive && (
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-red-600 rounded-r-sm shadow-[0px_-1px_22.5px_0px_#ff0404]" />
            )}
            
            {/* Tab button - Chrome style */}
            <button
              onClick={() => onTabChange(tab.id)}
              className={`relative flex items-center gap-2 px-4 py-2 transition-all min-w-[155px] ${
                isActive 
                  ? 'bg-white rounded-tl-[26px] shadow-sm' 
                  : 'bg-white/50 hover:bg-white/70 rounded-tl-[26px]'
              }`}
              style={{
                clipPath: isActive 
                  ? 'polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 0 100%)' 
                  : 'polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 0 100%)'
              }}
            >
              <Icon className="w-5 h-5" />
              <span className="font-semibold text-xs tracking-tight flex-1">
                {tab.name}
              </span>
              
              {/* Close button */}
              {tabs.length > 1 && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onTabClose(tab.id);
                  }}
                  className="w-3 h-3 rounded-full bg-red-500/50 hover:bg-red-500 flex items-center justify-center transition-colors"
                >
                  <X className="w-2 h-2 text-black" strokeWidth={3} />
                </button>
              )}
            </button>
          </div>
        );
      })}
    </div>
  );
}