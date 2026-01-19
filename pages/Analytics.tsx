
import React from 'react';
import { KPI, Campaign } from '../types';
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
  Cell
} from 'recharts';
import { ArrowUpRight, ArrowDownRight, Activity, TrendingUp, Users } from 'lucide-react';

interface Props {
  kpis: KPI[];
  campaigns: Campaign[];
}

const AnalyticsPage: React.FC<Props> = ({ kpis, campaigns }) => {
  const chartData = [
    { name: 'W1', mql: 400, adoption: 240 },
    { name: 'W2', mql: 300, adoption: 139 },
    { name: 'W3', mql: 200, adoption: 980 },
    { name: 'W4', mql: 278, adoption: 390 },
    { name: 'W5', mql: 189, adoption: 480 },
    { name: 'W6', mql: 239, adoption: 380 },
    { name: 'W7', mql: 349, adoption: 430 },
  ];

  return (
    <div className="space-y-10 animate-in fade-in duration-500">
      <header>
        <h2 className="text-3xl font-bold text-gray-900 tracking-tight">Performance Analytics</h2>
        <p className="text-gray-500 mt-1">Acompanhamento em tempo real dos KPIs do Q1.</p>
      </header>

      {/* KPI Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {kpis.map(kpi => (
          <div key={kpi.id} className="bg-white p-8 rounded-[32px] border border-gray-200 shadow-sm">
            <div className="flex justify-between items-start mb-4">
              <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">{kpi.name}</span>
              <div className={`flex items-center space-x-1 text-xs font-bold px-2 py-1 rounded-lg ${
                kpi.variation > 0 ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'
              }`}>
                {kpi.variation > 0 ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                <span>{Math.abs(kpi.variation)}%</span>
              </div>
            </div>
            <div className="flex items-baseline space-x-2">
              <span className="text-4xl font-bold text-gray-900">{kpi.result}{kpi.unit}</span>
              <span className="text-sm text-gray-400">/ meta {kpi.target}{kpi.unit}</span>
            </div>
            <div className="mt-6 w-full bg-gray-100 h-2 rounded-full overflow-hidden">
              <div 
                className="bg-blue-600 h-full rounded-full"
                style={{ width: `${(kpi.result / kpi.target) * 100}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Trend Chart */}
        <section className="bg-white p-8 rounded-[32px] border border-gray-200 shadow-sm">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-lg font-bold flex items-center">
              <TrendingUp className="mr-3 text-blue-500" size={20} /> Tendência de MQLs
            </h3>
            <select className="bg-gray-50 border-none text-xs font-bold text-gray-500 px-4 py-2 rounded-xl focus:ring-2 focus:ring-blue-500">
              <option>Últimas 7 semanas</option>
              <option>Todo o trimestre</option>
            </select>
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorMql" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F3F4F6" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#9CA3AF'}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#9CA3AF'}} />
                <Tooltip 
                  contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
                  itemStyle={{ fontWeight: 'bold' }}
                />
                <Area type="monotone" dataKey="mql" stroke="#3B82F6" strokeWidth={3} fillOpacity={1} fill="url(#colorMql)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </section>

        {/* Campaign Distribution */}
        <section className="bg-white p-8 rounded-[32px] border border-gray-200 shadow-sm">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-lg font-bold flex items-center">
              <Activity className="mr-3 text-green-500" size={20} /> Conversão por Campanha
            </h3>
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={campaigns}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F3F4F6" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 10, fill: '#9CA3AF'}} />
                <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#9CA3AF'}} />
                <Tooltip 
                  cursor={{fill: '#F9FAFB'}}
                  contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
                />
                <Bar dataKey={(c) => Object.values(c.kpiTargets)[0]} radius={[6, 6, 0, 0]}>
                  {campaigns.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>
      </div>
    </div>
  );
};

export default AnalyticsPage;
