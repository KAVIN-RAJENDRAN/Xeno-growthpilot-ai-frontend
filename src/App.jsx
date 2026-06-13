import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import { useTheme } from './hooks/useTheme';

// Pages
import Dashboard from './pages/Dashboard';
import GrowthAgent from './pages/GrowthAgent';
import Customers from './pages/Customers';
import Campaigns from './pages/Campaigns';
import Analytics from './pages/Analytics';
import Architecture from './pages/Architecture';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [preloadedGoal, setPreloadedGoal] = useState('');
  const { theme, toggleTheme, isDark } = useTheme();

  // Simulation status globally visible in the header
  const [simulatorActive, setSimulatorActive] = useState(false);
  const [simulatorProgress, setSimulatorProgress] = useState({ percent: 0 });

  const getPageTitle = () => {
    switch (activeTab) {
      case 'dashboard': return 'Executive Marketing Dashboard';
      case 'agent': return 'Autonomous AI Growth Agent';
      case 'customers': return 'Customer Demographics Directory';
      case 'campaigns': return 'Campaign Performance Hub';
      case 'analytics': return 'Performance Intelligence & ROI';
      case 'architecture': return 'System Architecture Diagram';
      default: return 'GrowthPilot AI';
    }
  };

  return (
    <div className="flex h-screen bg-slate-50 dark:bg-slate-950 font-sans overflow-hidden text-slate-800 dark:text-slate-200">
      {/* Sidebar Navigation */}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col h-full overflow-hidden">
        {/* Header */}
        <Header 
          title={getPageTitle()} 
          isDark={isDark} 
          toggleTheme={toggleTheme} 
          simulatorActive={simulatorActive}
          simulatorProgress={simulatorProgress}
        />

        {/* Scrollable Page Wrapper */}
        <main className="flex-1 overflow-hidden bg-slate-50/50 dark:bg-slate-950/20 bg-grid-pattern">
          {activeTab === 'dashboard' && (
            <Dashboard 
              setActiveTab={setActiveTab} 
              setPreloadedGoal={setPreloadedGoal} 
            />
          )}
          {activeTab === 'agent' && (
            <GrowthAgent 
              preloadedGoal={preloadedGoal}
              setPreloadedGoal={setPreloadedGoal}
              setSimulatorActive={setSimulatorActive}
              setSimulatorProgress={setSimulatorProgress}
            />
          )}
          {activeTab === 'customers' && <Customers />}
          {activeTab === 'campaigns' && <Campaigns />}
          {activeTab === 'analytics' && <Analytics />}
          {activeTab === 'architecture' && <Architecture />}
        </main>
      </div>
    </div>
  );
}
