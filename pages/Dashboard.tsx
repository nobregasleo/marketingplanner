
import React from 'react';
import { Campaign, Product } from '../types';
import { ChevronRight } from 'lucide-react';

interface Props {
  campaigns: Campaign[];
  products: Product[];
}

const Dashboard: React.FC<Props> = ({ campaigns, products }) => {
  // Q1 Weeks (Jan - March 2024)
  const weeks = Array.from({ length: 13 }, (_, i) => `W${i + 1}`);

  return (
    <div className="space-y-10 animate-in fade-in duration-500">
      <header>
        <h2 className="text-3xl font-bold text-gray-900 tracking-tight">Visão Estratégica — Q1 2024</h2>
        <p className="text-gray-500 mt-1">Mapa macro de execução e campanhas do trimestre.</p>
      </header>

      {/* Swimlanes Timeline */}
      <section className="bg-white rounded-3xl border border-gray-200 p-8 shadow-sm overflow-hidden">
        <h3 className="text-lg font-semibold mb-6 flex items-center">
          Timeline de Produtos
          <span className="ml-3 text-xs font-normal bg-blue-50 text-blue-600 px-2 py-1 rounded-full uppercase tracking-wider">Macro Roadmap</span>
        </h3>
        
        <div className="overflow-x-auto pb-4">
          <div className="min-w-[1200px]">
            {/* Header: Weeks */}
            <div className="grid grid-cols-[180px_1fr] border-b border-gray-100 pb-4">
              <div className="text-xs font-bold text-gray-400 uppercase tracking-widest">Produto</div>
              <div className="grid grid-cols-13 gap-1">
                {weeks.map(w => (
                  <div key={w} className="text-center text-[10px] font-bold text-gray-400 uppercase tracking-widest">{w}</div>
                ))}
              </div>
            </div>

            {/* Rows */}
            {products.map(product => (
              <div key={product.id} className="grid grid-cols-[180px_1fr] py-6 border-b border-gray-50 last:border-0 items-center">
                <div className="font-semibold text-gray-700 text-sm pr-4">{product.name}</div>
                <div className="grid grid-cols-13 gap-1 h-12 relative">
                  {/* Background Grid Lines */}
                  {Array.from({ length: 13 }).map((_, i) => (
                    <div key={i} className="border-l border-gray-50 h-full first:border-l-0"></div>
                  ))}
                  
                  {/* Campaign Blocks */}
                  {campaigns.filter(c => c.product === product.name).map(c => {
                    const startWeek = Math.max(0, Math.floor((new Date(c.startDate).getTime() - new Date('2024-01-01').getTime()) / (7 * 24 * 60 * 60 * 1000)));
                    const endWeek = Math.min(12, Math.floor((new Date(c.endDate).getTime() - new Date('2024-01-01').getTime()) / (7 * 24 * 60 * 60 * 1000)));
                    const width = endWeek - startWeek + 1;
                    
                    return (
                      <div 
                        key={c.id}
                        className="absolute h-10 rounded-xl flex items-center px-4 text-xs font-semibold text-white shadow-md transition-transform hover:scale-[1.02] cursor-pointer"
                        style={{ 
                          left: `${(startWeek / 13) * 100}%`, 
                          width: `${(width / 13) * 100}%`,
                          backgroundColor: c.color,
                          top: '50%',
                          transform: 'translateY(-50%)'
                        }}
                      >
                        <span className="truncate">{c.name}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Summary Table */}
      <section className="bg-white rounded-3xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="px-8 py-6 border-b border-gray-100 flex justify-between items-center">
          <h3 className="text-lg font-semibold">Resumo de Campanhas</h3>
          <button className="text-sm font-medium text-blue-600 hover:text-blue-700 flex items-center">
            Ver todas <ChevronRight size={16} />
          </button>
        </div>
        <table className="w-full text-left">
          <thead className="bg-gray-50 text-gray-500 uppercase text-[10px] font-bold tracking-widest">
            <tr>
              <th className="px-8 py-4">Produto</th>
              <th className="px-8 py-4">Campanha</th>
              <th className="px-8 py-4">Objetivo</th>
              <th className="px-8 py-4">Período</th>
              <th className="px-8 py-4">KPI Primário</th>
              <th className="px-8 py-4">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {campaigns.map(c => (
              <tr key={c.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-8 py-5 text-sm font-medium text-gray-600">{c.product}</td>
                <td className="px-8 py-5 text-sm font-semibold text-gray-900">{c.name}</td>
                <td className="px-8 py-5">
                  <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded-lg text-xs font-medium">{c.objective}</span>
                </td>
                <td className="px-8 py-5 text-xs text-gray-500">
                  {new Date(c.startDate).toLocaleDateString()} — {new Date(c.endDate).toLocaleDateString()}
                </td>
                <td className="px-8 py-5 text-sm font-medium text-gray-700">{c.kpiPrimary}</td>
                <td className="px-8 py-5">
                  <span className={`px-2 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider ${
                    c.status === 'Em Andamento' ? 'bg-blue-50 text-blue-600' : 'bg-gray-100 text-gray-500'
                  }`}>
                    {c.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
};

export default Dashboard;
