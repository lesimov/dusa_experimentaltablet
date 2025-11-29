import { useState } from 'react';
import Sidebar from './components/Sidebar';
import Profile from './components/Profile';
import Dashboard from './components/Dashboard';
import { Toaster } from './components/ui/sonner';

export interface Tab {
  id: string;
  name: string;
  icon: string;
  component: string;
}

export interface UserData {
  name: string;
  rank: string;
  rankLevel: number;
  photo: string;
}

function App() {
  const [tabs, setTabs] = useState<Tab[]>([
    { id: 'unit-patrols', name: 'Unit (Patrols)', icon: 'users', component: 'unit-patrols' }
  ]);
  const [activeTab, setActiveTab] = useState('unit-patrols');

  const userData: UserData = {
    name: 'Velenica Tarkovski',
    rank: 'Polis Memuru',
    rankLevel: 3,
    photo: ''
  };

  const openTab = (tab: Tab) => {
    // Check if tab already exists
    const existingTab = tabs.find(t => t.id === tab.id);
    
    if (existingTab) {
      // Tab already exists, just switch to it
      setActiveTab(tab.id);
    } else {
      // Add new tab
      setTabs([...tabs, tab]);
      setActiveTab(tab.id);
    }
  };

  const closeTab = (tabId: string) => {
    // Don't allow closing dashboard
    if (tabId === 'dashboard') return;

    const currentIndex = tabs.findIndex(t => t.id === tabId);
    const newTabs = tabs.filter(t => t.id !== tabId);
    
    setTabs(newTabs);

    // If closing active tab, switch to previous tab
    if (activeTab === tabId) {
      const previousTab = currentIndex > 0 ? newTabs[currentIndex - 1] : newTabs[0];
      setActiveTab(previousTab.id);
    }
  };

  return (
    <div 
      className="relative bg-cover bg-center"
      style={{ 
        width: '1194px', 
        height: '821px',
        backgroundImage: 'url(https://images.unsplash.com/photo-1729048228129-64569b44caa7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb2xpY2UlMjBzdGF0aW9uJTIwYmFja2dyb3VuZCUyMHRleHR1cmV8ZW58MXx8fHwxNzYzNTEwNDY0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral)'
      }}
    >
      {/* Background overlay for better readability */}
      <div className="absolute inset-0 bg-black/40" />

      {/* Main Container */}
      <div className="relative flex h-full" style={{ gap: '30px' }}>
        {/* Sidebar */}
        <Sidebar onTabOpen={openTab} activeTab={activeTab} />

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col relative">
          {/* Top Right Controls */}
          <div className="absolute z-20 flex items-center gap-3" style={{ top: '9px', right: '30px' }}>
            <Profile user={userData} />
          </div>

          {/* Dashboard Content with integrated tabs */}
          <div style={{ marginTop: '28px', marginBottom: '28px' }}>
            <Dashboard 
              userRank={userData.rankLevel} 
              tabs={tabs}
              activeTab={activeTab} 
              onTabChange={setActiveTab}
              onTabClose={closeTab}
            />
          </div>
        </div>
      </div>

      <Toaster />
    </div>
  );
}

export default App;