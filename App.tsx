import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import StatCard from './components/StatCard';
import { GrowthLineChart, SalesBarChart, TrafficPieChart } from './components/DashboardCharts';
import DataTable from './components/DataTable';
import { KPI_METRICS, USER_GROWTH_DATA, SALES_BY_REGION, TRAFFIC_SOURCES, RECENT_TRANSACTIONS } from './constants';
import { Calendar, Download, Settings, User as UserIcon, Bell, Shield, Moon, Sun, Monitor } from 'lucide-react';
import { KPIMetric, UserGrowthData, Transaction } from './types';

// --- Page Components ---

const DashboardPage: React.FC<{
  kpiData: KPIMetric[];
  growthData: UserGrowthData[];
  transactions: Transaction[];
  isDarkMode: boolean;
  isLoading: boolean;
}> = ({ kpiData, growthData, transactions, isDarkMode, isLoading }) => (
  <div className="space-y-6 animate-fade-in">
    {/* Header */}
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Dashboard Overview</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Welcome back, here's what's happening with your store today.</p>
      </div>
      
      <div className="flex items-center space-x-3 bg-white dark:bg-gray-800 p-1 rounded-lg border border-gray-200 dark:border-gray-700 shadow-sm">
        <button className="px-3 py-1.5 text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white rounded-md hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">Day</button>
        <button className="px-3 py-1.5 text-sm font-medium text-primary bg-indigo-50 dark:bg-indigo-900/30 rounded-md shadow-sm">Week</button>
        <button className="px-3 py-1.5 text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white rounded-md hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">Month</button>
        <div className="h-4 w-px bg-gray-300 dark:bg-gray-600 mx-1"></div>
        <button className="px-2 text-gray-500 dark:text-gray-400 hover:text-primary dark:hover:text-primary">
          <Calendar className="w-5 h-5" />
        </button>
      </div>
    </div>

    {/* KPI Grid */}
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {kpiData.map((metric, index) => (
        <StatCard key={index} data={metric} isLoading={isLoading} />
      ))}
    </div>

    {/* Charts Grid */}
    <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
      <div className="xl:col-span-2">
        <GrowthLineChart data={growthData} isDarkMode={isDarkMode} isLoading={isLoading} />
      </div>
      <div className="xl:col-span-1">
        <TrafficPieChart data={TRAFFIC_SOURCES} isDarkMode={isDarkMode} isLoading={isLoading} />
      </div>
      <div className="lg:col-span-2 xl:col-span-3">
         <SalesBarChart data={SALES_BY_REGION} isDarkMode={isDarkMode} isLoading={isLoading} />
      </div>
    </div>

    {/* Recent Transactions */}
    <div>
      <DataTable data={transactions} onExport={() => alert('Exporting data...')} />
    </div>
  </div>
);

const ReportsPage: React.FC = () => (
  <div className="space-y-6 animate-fade-in">
    <div className="flex justify-between items-center">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Reports & Analysis</h1>
      <button className="flex items-center px-4 py-2 bg-primary text-white rounded-lg hover:bg-indigo-600 transition-colors">
        <Download className="w-4 h-4 mr-2" />
        Export All
      </button>
    </div>
    <div className="bg-white dark:bg-gray-800 rounded-xl p-8 text-center border border-gray-200 dark:border-gray-700">
      <div className="max-w-md mx-auto">
        <div className="bg-indigo-50 dark:bg-indigo-900/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
          <Download className="w-8 h-8 text-primary" />
        </div>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Monthly Performance Report</h3>
        <p className="text-gray-500 dark:text-gray-400 mb-6">
          Your report for October 2023 is ready. It includes detailed breakdown of revenue, user acquisition, and regional sales performance.
        </p>
        <button className="text-primary font-medium hover:text-indigo-600 dark:hover:text-indigo-400">View Detailed Report &rarr;</button>
      </div>
    </div>
  </div>
);

const AnalyticsPage: React.FC<{ isDarkMode: boolean }> = ({ isDarkMode }) => (
  <div className="space-y-6 animate-fade-in">
    <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Deep Dive Analytics</h1>
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
       <div className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700">
          <h3 className="font-bold text-gray-900 dark:text-white mb-4">Conversion Funnel</h3>
          <div className="h-64 flex items-center justify-center text-gray-400 dark:text-gray-500 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
            Funnel Visualization Placeholder
          </div>
       </div>
       <div className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700">
          <h3 className="font-bold text-gray-900 dark:text-white mb-4">Retention Cohorts</h3>
          <div className="h-64 flex items-center justify-center text-gray-400 dark:text-gray-500 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
            Cohort Analysis Placeholder
          </div>
       </div>
    </div>
  </div>
);

const SettingsPage: React.FC<{ isDarkMode: boolean, toggleTheme: () => void }> = ({ isDarkMode, toggleTheme }) => (
  <div className="max-w-3xl space-y-8 animate-fade-in">
    <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Settings</h1>
    
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
      <div className="p-6 border-b border-gray-200 dark:border-gray-700">
        <h2 className="text-lg font-medium text-gray-900 dark:text-white mb-1">Appearance</h2>
        <p className="text-sm text-gray-500 dark:text-gray-400">Customize how Lumina looks on your device.</p>
      </div>
      <div className="p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-gray-100 dark:bg-gray-700 rounded-lg">
              {isDarkMode ? <Moon className="w-5 h-5 text-gray-600 dark:text-gray-300" /> : <Sun className="w-5 h-5 text-gray-600" />}
            </div>
            <div>
              <p className="font-medium text-gray-900 dark:text-white">Dark Mode</p>
              <p className="text-sm text-gray-500 dark:text-gray-400">Adjust the appearance to reduce glare and give your eyes a break.</p>
            </div>
          </div>
          <button 
            onClick={toggleTheme}
            className={`
              relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none
              ${isDarkMode ? 'bg-primary' : 'bg-gray-200'}
            `}
          >
            <span className={`
              pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out
              ${isDarkMode ? 'translate-x-5' : 'translate-x-0'}
            `} />
          </button>
        </div>
      </div>
    </div>

    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
      <div className="p-6 border-b border-gray-200 dark:border-gray-700">
        <h2 className="text-lg font-medium text-gray-900 dark:text-white mb-1">Notifications</h2>
        <p className="text-sm text-gray-500 dark:text-gray-400">Manage your alert preferences.</p>
      </div>
      <div className="p-6 space-y-4">
        {['Email Digest', 'Real-time Alerts', 'Marketing Updates'].map((item) => (
          <div key={item} className="flex items-center justify-between">
             <span className="text-gray-700 dark:text-gray-300">{item}</span>
             <div className="w-10 h-6 bg-gray-200 dark:bg-gray-700 rounded-full relative cursor-pointer">
               <div className="w-4 h-4 bg-white rounded-full absolute top-1 left-1 shadow-sm"></div>
             </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const ProfilePage: React.FC = () => (
  <div className="space-y-6 animate-fade-in">
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-8">
      <div className="flex flex-col md:flex-row items-center gap-6">
        <img src="https://picsum.photos/150/150" alt="Profile" className="w-24 h-24 rounded-full ring-4 ring-gray-50 dark:ring-gray-700" />
        <div className="text-center md:text-left">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Alex Morgan</h1>
          <p className="text-gray-500 dark:text-gray-400">Senior Administrator</p>
          <div className="mt-4 flex flex-wrap justify-center md:justify-start gap-2">
            <span className="px-3 py-1 bg-indigo-50 dark:bg-indigo-900/30 text-primary rounded-full text-sm font-medium">Pro Plan</span>
            <span className="px-3 py-1 bg-green-50 dark:bg-green-900/30 text-green-600 dark:text-green-400 rounded-full text-sm font-medium">Verified</span>
          </div>
        </div>
      </div>
    </div>
    
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
       <div className="md:col-span-2 bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
         <h3 className="font-bold text-gray-900 dark:text-white mb-4">Recent Activity</h3>
         <div className="space-y-4">
           {[1, 2, 3].map((i) => (
             <div key={i} className="flex gap-4 items-start pb-4 border-b border-gray-100 dark:border-gray-700 last:border-0 last:pb-0">
               <div className="w-8 h-8 rounded-full bg-gray-100 dark:bg-gray-700 flex items-center justify-center flex-shrink-0">
                 <Bell className="w-4 h-4 text-gray-500" />
               </div>
               <div>
                 <p className="text-sm text-gray-900 dark:text-gray-200 font-medium">System Alert</p>
                 <p className="text-xs text-gray-500 dark:text-gray-400">Database backup completed successfully.</p>
                 <p className="text-xs text-gray-400 mt-1">2 hours ago</p>
               </div>
             </div>
           ))}
         </div>
       </div>
       
       <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
         <h3 className="font-bold text-gray-900 dark:text-white mb-4">Security</h3>
         <div className="space-y-3">
            <button className="w-full text-left px-4 py-3 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors flex items-center justify-between group">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Change Password</span>
              <Shield className="w-4 h-4 text-gray-400 group-hover:text-primary" />
            </button>
            <button className="w-full text-left px-4 py-3 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors flex items-center justify-between group">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">2FA Settings</span>
              <Monitor className="w-4 h-4 text-gray-400 group-hover:text-primary" />
            </button>
         </div>
       </div>
    </div>
  </div>
);

// --- Main App Component ---

const App: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  
  // Real-time Data State
  const [kpiData, setKpiData] = useState(KPI_METRICS);
  const [growthData, setGrowthData] = useState(USER_GROWTH_DATA);
  const [transactions, setTransactions] = useState(RECENT_TRANSACTIONS);

  // Toggle Dark Mode
  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
    if (!isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  // Simulate Initial Load
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000); // 2 second loading simulation
    return () => clearTimeout(timer);
  }, []);

  // Simulate Real-time Updates
  useEffect(() => {
    const interval = setInterval(() => {
      // 1. Update KPI Values slightly
      setKpiData(prev => prev.map(metric => {
        const isMoney = metric.label.includes('Revenue');
        const numValue = parseFloat(metric.value.replace(/[^0-9.-]+/g, ""));
        const variance = (Math.random() - 0.5) * (isMoney ? 100 : 5);
        const newValue = Math.max(0, numValue + variance);
        
        return {
          ...metric,
          value: isMoney 
            ? `$${newValue.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}`
            : Math.floor(newValue).toLocaleString()
        };
      }));

      // 2. Add variation to the last month of growth data
      setGrowthData(prev => {
        const newData = [...prev];
        const lastIndex = newData.length - 1;
        const lastItem = newData[lastIndex];
        const varianceUsers = Math.floor((Math.random() - 0.5) * 50);
        newData[lastIndex] = {
          ...lastItem,
          users: lastItem.users + varianceUsers,
          active: lastItem.active + Math.floor(varianceUsers * 0.8)
        };
        return newData;
      });

      // 3. Randomly add a new transaction occasionally (10% chance per tick)
      if (Math.random() > 0.9) {
        const newTx: Transaction = {
          id: `#${Math.floor(Math.random() * 100000)}`,
          user: { name: 'New User', email: 'user@example.com', avatar: `https://picsum.photos/32/32?random=${Math.random()}` },
          status: 'Pending',
          amount: Math.random() * 200,
          date: new Date().toISOString(),
          category: 'New Sale'
        };
        setTransactions(prev => [newTx, ...prev].slice(0, 50)); // Keep last 50
      }

    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const renderContent = () => {
    switch (currentPage) {
      case 'dashboard':
        return <DashboardPage kpiData={kpiData} growthData={growthData} transactions={transactions} isDarkMode={isDarkMode} isLoading={isLoading} />;
      case 'reports':
        return <ReportsPage />;
      case 'analytics':
        return <AnalyticsPage isDarkMode={isDarkMode} />;
      case 'settings':
        return <SettingsPage isDarkMode={isDarkMode} toggleTheme={toggleTheme} />;
      case 'profile':
        return <ProfilePage />;
      default:
        return <DashboardPage kpiData={kpiData} growthData={growthData} transactions={transactions} isDarkMode={isDarkMode} isLoading={isLoading} />;
    }
  };

  return (
    <div className={`min-h-screen bg-gray-50 dark:bg-gray-900 flex font-sans transition-colors duration-200 ${isDarkMode ? 'dark' : ''}`}>
      {/* Sidebar Navigation */}
      <Sidebar 
        isOpen={sidebarOpen} 
        onClose={() => setSidebarOpen(false)} 
        currentPage={currentPage}
        onNavigate={setCurrentPage}
      />

      {/* Main Content Wrapper */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        
        {/* Top Navbar */}
        <Navbar 
          onMenuClick={() => setSidebarOpen(true)} 
          isDarkMode={isDarkMode}
          toggleTheme={toggleTheme}
        />

        {/* Scrollable Content Area */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 relative">
          {renderContent()}
        </main>
      </div>
    </div>
  );
};

export default App;