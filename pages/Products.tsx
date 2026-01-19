
import React, { useState } from 'react';
import { Product, Campaign, Task } from '../types';
import { Target, MessageSquare, AlertCircle, Calendar } from 'lucide-react';

interface Props {
  products: Product[];
  campaigns: Campaign[];
  tasks: Task[];
}

const ProductsPage: React.FC<Props> = ({ products, campaigns, tasks }) => {
  const [selectedProductId, setSelectedProductId] = useState(products[0].id);
  const product = products.find(p => p.id === selectedProductId)!;

  const productCampaigns = campaigns.filter(c => c.product === product.name);
  const weekTasks = tasks.filter(t => t.product === product.name);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <header className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold text-gray-900 tracking-tight">Quadros por Produto</h2>
          <p className="text-gray-500 mt-1">Foco e execução dedicada para cada linha de negócio.</p>
        </div>
        <div className="flex bg-white p-1 rounded-2xl border border-gray-200">
          {products.map(p => (
            <button
              key={p.id}
              onClick={() => setSelectedProductId(p.id)}
              className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
                selectedProductId === p.id ? 'bg-blue-600 text-white shadow-md' : 'text-gray-500 hover:bg-gray-50'
              }`}
            >
              {p.name}
            </button>
          ))}
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Strategy Column */}
        <div className="lg:col-span-1 space-y-6">
          <section className="bg-white p-8 rounded-[32px] border border-gray-200 shadow-sm">
            <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-6 flex items-center">
              <Target size={16} className="mr-2 text-blue-500" /> Objetivo do Trimestre
            </h3>
            <p className="text-xl font-bold text-gray-900 leading-tight">
              {product.q1Objective}
            </p>
          </section>

          <section className="bg-white p-8 rounded-[32px] border border-gray-200 shadow-sm">
            <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-6 flex items-center">
              <MessageSquare size={16} className="mr-2 text-indigo-500" /> Mensagens-Chave
            </h3>
            <ul className="space-y-4">
              {product.keyMessages.map((msg, i) => (
                <li key={i} className="flex items-start">
                  <div className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-2 mr-3 shrink-0"></div>
                  <span className="text-gray-700 text-sm font-medium">{msg}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="bg-orange-50 p-8 rounded-[32px] border border-orange-100 shadow-sm">
            <h3 className="text-sm font-bold text-orange-400 uppercase tracking-widest mb-4 flex items-center">
              <AlertCircle size={16} className="mr-2" /> Observações e Riscos
            </h3>
            <p className="text-sm text-orange-800 italic leading-relaxed">
              "{product.notes}"
            </p>
          </section>
        </div>

        {/* Execution Column */}
        <div className="lg:col-span-2 space-y-6">
          <section className="bg-white rounded-[32px] border border-gray-200 shadow-sm overflow-hidden">
            <div className="px-8 py-6 border-b border-gray-100">
              <h3 className="text-lg font-bold">Campanhas Ativas</h3>
            </div>
            <div className="divide-y divide-gray-100">
              {productCampaigns.map(c => (
                <div key={c.id} className="p-6 flex items-center justify-between hover:bg-gray-50 transition-colors">
                  <div className="flex items-center">
                    <div className="w-2 h-10 rounded-full mr-4" style={{ backgroundColor: c.color }}></div>
                    <div>
                      <h4 className="font-bold text-gray-900">{c.name}</h4>
                      <p className="text-xs text-gray-500 uppercase tracking-wider font-bold mt-0.5">{c.status}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-sm font-bold text-gray-900">{Object.values(c.kpiTargets)[0]}</span>
                    <p className="text-[10px] text-gray-400 font-bold uppercase">{c.kpiPrimary}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="bg-white rounded-[32px] border border-gray-200 shadow-sm overflow-hidden">
            <div className="px-8 py-6 border-b border-gray-100 flex items-center justify-between">
              <h3 className="text-lg font-bold flex items-center">
                <Calendar className="mr-2 text-gray-400" size={20} /> Execução da Semana
              </h3>
            </div>
            <div className="p-8">
               <div className="space-y-4">
                {weekTasks.length > 0 ? weekTasks.map(t => (
                  <div key={t.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl border border-gray-100">
                    <div className="flex items-center space-x-4">
                      <div className="w-10 h-10 rounded-xl bg-white border border-gray-100 flex items-center justify-center text-gray-400 shadow-sm">
                        <Calendar size={18} />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-gray-900">{t.title}</p>
                        <p className="text-xs text-gray-500">{t.channel} • {new Date(t.date).toLocaleDateString()}</p>
                      </div>
                    </div>
                    <span className={`px-3 py-1.5 rounded-xl text-[10px] font-bold uppercase tracking-wider ${
                      t.status === 'Publicado' ? 'bg-green-100 text-green-700' : 'bg-white text-gray-500'
                    }`}>
                      {t.status}
                    </span>
                  </div>
                )) : (
                  <p className="text-center py-10 text-gray-400 italic">Sem tarefas para esta semana.</p>
                )}
               </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default ProductsPage;
