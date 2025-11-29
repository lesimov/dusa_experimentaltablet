import { Home, Database as DatabaseIcon, Flag, FileText, X } from 'lucide-react';
import StatCards from './dashboard/StatCards';
import Chat from './dashboard/Chat';
import Announcements from './dashboard/Announcements';
import LatestAlerts from './dashboard/LatestAlerts';
import Database from './database/Database';
import VehicleDatabase from './database/VehicleDatabase';
import PrisonDatabase from './database/PrisonDatabase';
import UnitPatrols from './dispatch/UnitPatrols';
import LiveMap from './dispatch/LiveMap';
import PenaltiesPanel from './penalties/PenaltiesPanel';
import PenaltyDetailPanel from './penalties/PenaltyDetailPanel';
import EmployeesPage from './employees/EmployeesPage';

interface Tab {
  id: string;
  name: string;
  icon: string;
}

interface DashboardProps {
  userRank: number;
  tabs: Tab[];
  activeTab: string;
  onTabChange: (tabId: string) => void;
  onTabClose: (tabId: string) => void;
}

const getIconForTab = (iconName: string) => {
  const icons: { [key: string]: any } = {
    home: Home,
    dashboard: Home,
    database: DatabaseIcon,
    penalties: Flag,
    reports: FileText,
  };
  return icons[iconName] || Home;
};

export default function Dashboard({ userRank, tabs, activeTab, onTabChange, onTabClose }: DashboardProps) {
  // Show only last 3 tabs (most recent)
  const visibleTabs = tabs.slice(-3);

  return (
    <div className="relative" style={{ width: '861px', height: '764px' }}>
      {/* Tabs - positioned above the white container */}
      <div className="flex mb-[-1px] relative z-10" style={{ height: '35px' }}>
        {visibleTabs.map((tab) => {
          const Icon = getIconForTab(tab.icon);
          const isActive = activeTab === tab.id;
          const isDashboard = tab.id === 'dashboard';
          
          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-tl-lg rounded-tr-lg min-w-[155px] transition-all relative ${
                isActive 
                  ? 'bg-[var(--police-tab-active)] shadow-sm' 
                  : 'bg-[var(--police-tab-inactive)] hover:bg-[var(--police-tab-inactive-hover)] text-white/70'
              }`}
            >
              {/* Active indicator - red horizontal glow frame at bottom */}
              {isActive && (
                <div 
                  className="absolute bottom-0 left-0 right-0 h-[3px] rounded-full"
                  style={{
                    background: 'var(--police-red)',
                    boxShadow: '0 -1px 22.5px 0 var(--police-red-glow)'
                  }}
                />
              )}
              
              <Icon className={`w-5 h-5 ${isActive ? 'text-[var(--police-text-primary)]' : 'text-white/70'}`} />
              <span className={`font-semibold text-xs tracking-tight flex-1 text-left ${
                isActive ? 'text-[var(--police-text-primary)]' : 'text-white/70'
              }`}>
                {tab.name}
              </span>
              
              {/* Close button - show only if not dashboard */}
              {!isDashboard && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onTabClose(tab.id);
                  }}
                  className="w-4 h-4 rounded-full flex items-center justify-center transition-colors"
                  style={{
                    background: 'var(--police-red)',
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.background = '#CC0000'}
                  onMouseLeave={(e) => e.currentTarget.style.background = 'var(--police-red)'}
                >
                  <X className="w-3 h-3 text-white" strokeWidth={3} />
                </button>
              )}
            </button>
          );
        })}
      </div>

      {/* Main Dashboard Content */}
      <div className="p-6 bg-[var(--police-card-bg)] rounded-tr-[26px] rounded-br-[26px] rounded-bl-[26px] overflow-hidden" style={{ width: '861px', height: '729px' }}>
        {activeTab === 'dashboard' && (
          <>
            {/* Top Row - Stat Cards */}
            <StatCards />

            {/* Bottom Row - Chat and Announcements/Alerts */}
            <div className="flex gap-6 mt-6">
              {/* Left Column - Chat */}
              <Chat />

              {/* Right Column - Announcements & Alerts */}
              <div className="flex flex-col gap-6">
                <Announcements userRank={userRank} />
                <LatestAlerts />
              </div>
            </div>
          </>
        )}

        {activeTab === 'database' && (
          <Database />
        )}

        {activeTab === 'database-citizens' && (
          <Database />
        )}

        {activeTab === 'database-vehicles' && (
          <VehicleDatabase />
        )}

        {activeTab === 'database-prison' && (
          <PrisonDatabase />
        )}

        {activeTab === 'dispatch' && (
          <UnitPatrols />
        )}

        {activeTab === 'dispatch-units' && (
          <UnitPatrols />
        )}

        {activeTab === 'dispatch-map' && (
          <LiveMap />
        )}

        {activeTab === 'penalties' && (
          <div className="flex gap-6 h-full">
            {/* Sol Panel - Penalties List */}
            <PenaltiesPanel 
              onCreatePenalty={() => {
                console.log('Create penalty clicked');
              }}
              onSearch={(query) => {
                console.log('Search:', query);
              }}
            />

            {/* Sağ Panel - Boş (sonraki prompt'ta eklenecek) */}
            <div className="flex-1 rounded-[18px]">
              <PenaltyDetailPanel
                penaltyId="5"
                initialData={{
                  id: "5",
                  name: "Hafif Adam Yaralama",
                  code: "GUNSHOT-1",
                  description: "Olay yerinden gelen ilk ihbardan sonra olay yeri incelendiğinde, olay yerinde 12 adedi kullanmış vaziyette 9mm 52 adet mermi bulunmuştur.",
                  duration: { value: "1 Gün", unit: "Gün" },
                  cost: { value: "100$", currency: "$" },
                }}
                onSave={async (data) => {
                  console.log('Saving penalty data:', data);
                  // API call would go here
                  await new Promise(resolve => setTimeout(resolve, 1000));
                }}
              />
            </div>
          </div>
        )}

        {activeTab === 'penalties-detail' && (
          <div className="flex gap-6 h-full">
            {/* Sol Panel - Penalties List */}
            <PenaltiesPanel 
              onCreatePenalty={() => {
                console.log('Create penalty clicked');
              }}
              onSearch={(query) => {
                console.log('Search:', query);
              }}
            />

            {/* Sağ Panel - Penalty Detail */}
            <div className="flex-1 rounded-[18px]">
              <PenaltyDetailPanel
                penaltyId="5"
                initialData={{
                  id: "5",
                  name: "Hafif Adam Yaralama",
                  code: "GUNSHOT-1",
                  description: "Olay yerinden gelen ilk ihbardan sonra olay yeri incelendiğinde, olay yerinde 12 adedi kullanmış vaziyette 9mm 52 adet mermi bulunmuştur.",
                  duration: { value: "1 Gün", unit: "Gün" },
                  cost: { value: "100$", currency: "$" },
                }}
                onSave={async (data) => {
                  console.log('Saving penalty data:', data);
                  await new Promise(resolve => setTimeout(resolve, 1000));
                }}
              />
            </div>
          </div>
        )}

        {activeTab === 'employees' && (
          <EmployeesPage />
        )}
      </div>
    </div>
  );
}