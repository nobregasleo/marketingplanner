
import React, { useState, useMemo } from 'react';
import { 
  LayoutDashboard, 
  Target, 
  Calendar as CalendarIcon, 
  Hash, 
  BarChart3, 
  Box, 
  Search, 
  Plus, 
  ChevronRight,
  Mail,
  Share2,
  FileText,
  Monitor,
  Menu,
  X,
  Filter
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { INITIAL_CAMPAIGNS, INITIAL_TASKS, INITIAL_PRODUCTS, INITIAL_KPIS } from './data';
import { Campaign, Task, Product, KPI, Status } from './types';

// Pages
import Dashboard from './pages/Dashboard';
import CampaignsPage from './pages/Campaigns';
import CalendarPage from './pages/Calendar';
import ChannelPlanPage from './pages/ChannelPlan';
import AnalyticsPage from './pages/Analytics';
import ProductsPage from './pages/Products';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  
  // App State
  const [campaigns, setCampaigns] = useState<Campaign[]>(INITIAL_CAMPAIGNS);
  const [tasks, setTasks] = useState<Task[]>(INITIAL_TASKS);
  const [products] = useState<Product[]>(INITIAL_PRODUCTS);
  const [kpis] = useState<KPI[]>(INITIAL_KPIS);

  const navItems = [
    { id: 'dashboard', label: 'Estratégia Macro', icon: <LayoutDashboard size={20} /> },
    { id: 'campaigns', label: 'Campanhas (Briefs)', icon: <Target size={20} /> },
    { id: 'calendar', label: 'Calendário Micro', icon: <CalendarIcon size={20} /> },
    { id: 'channels', label: 'Plano por Canal', icon: <Hash size={20} /> },
    { id: 'analytics', label: 'Dashboard KPIs', icon: <BarChart3 size={20} /> },
    { id: 'products', label: 'Visão por Produto', icon: <Box size={20} /> },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard campaigns={campaigns} products={products} />;
      case 'campaigns':
        return <CampaignsPage campaigns={campaigns} onAddCampaign={(c) => setCampaigns([...campaigns, c])} />;
      case 'calendar':
        return <CalendarPage tasks={tasks} campaigns={campaigns} onUpdateTask={(id, updates) => {
            setTasks(tasks.map(t => t.id === id ? { ...t, ...updates } : t));
          }} 
        />;
      case 'channels':
        return <ChannelPlanPage tasks={tasks} />;
      case 'analytics':
        return <AnalyticsPage kpis={kpis} campaigns={campaigns} />;
      case 'products':
        return <ProductsPage products={products} campaigns={campaigns} tasks={tasks} />;
      default:
        return <Dashboard campaigns={campaigns} products={products} />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      {/* Sidebar */}
      <aside 
        className={`${sidebarOpen ? 'w-64' : 'w-20'} bg-white border-r border-gray-200 transition-all duration-300 flex flex-col z-50`}
      >
        <div className="p-6 flex items-center justify-between">
          {sidebarOpen && <h1 className="text-xl font-bold text-gray-800 tracking-tight">Q1 Marketing</h1>}
          <button 
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
          >
            {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        <nav className="flex-1 px-4 space-y-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center p-3 rounded-xl transition-all ${
                activeTab === item.id 
                  ? 'bg-blue-50 text-blue-600 font-medium' 
                  : 'text-gray-500 hover:bg-gray-50 hover:text-gray-700'
              }`}
            >
              <span className={`${activeTab === item.id ? 'text-blue-600' : 'text-gray-400'}`}>
                {item.icon}
              </span>
              {sidebarOpen && <span className="ml-3 text-sm">{item.label}</span>}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-gray-100">
          <div className={`flex items-center space-x-3 ${sidebarOpen ? 'px-2' : 'justify-center'}`}>
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-500 to-indigo-600 flex items-center justify-center text-white text-xs font-bold">
              MA
            </div>
            {sidebarOpen && (
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 truncate">Marketing Admin</p>
                <p className="text-xs text-gray-500 truncate">q1_lead@company.com</p>
              </div>
            )}
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Header */}
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-8 shrink-0">
          <div className="flex items-center space-x-4 flex-1">
            <div className="relative max-w-md w-full">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                <Search size={16} />
              </span>
              <input
                type="text"
                placeholder="Buscar campanhas, tarefas ou assets..."
                className="block w-full pl-10 pr-3 py-2 border border-gray-200 rounded-xl bg-gray-50 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <button className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-xl text-sm font-medium hover:bg-blue-700 transition-colors shadow-sm">
              <Plus size={18} />
              <span>Novo</span>
            </button>
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto custom-scrollbar p-8">
          {renderContent()}
        </div>
      </main>
    </div>
  );
};

export default App;
