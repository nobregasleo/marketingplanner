
import React, { useState } from 'react';
import { Campaign } from '../types';
// Add Box to imports
import { Target, Users, Zap, Hash, BarChart, AlertTriangle, Plus, Box } from 'lucide-react';

interface Props {
  campaigns: Campaign[];
  onAddCampaign: (campaign: Campaign) => void;
}

const CampaignsPage: React.FC<Props> = ({ campaigns, onAddCampaign }) => {
  const [selectedCampaign, setSelectedCampaign] = useState<Campaign | null>(null);

  // Fix: Explicitly type as React.FC to allow 'key' and other standard component props
  const BriefCard: React.FC<{ campaign: Campaign }> = ({ campaign }) => (
    <div 
      onClick={() => setSelectedCampaign(campaign)}
      className="bg-white border border-gray-200 rounded-3xl p-6 shadow-sm hover:shadow-md transition-all cursor-pointer group"
    >
      <div className="flex justify-between items-start mb-4">
        <div 
          className="w-10 h-10 rounded-2xl flex items-center justify-center text-white shadow-lg"
          style={{ backgroundColor: campaign.color }}
        >
          <Target size={20} />
        </div>
        <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{campaign.product}</span>
      </div>
      
      <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">{campaign.name}</h3>
      <p className="text-sm text-gray-500 line-clamp-2 mb-6">{campaign.valueProp}</p>
      
      <div className="space-y-3">
        <div className="flex items-center text-xs text-gray-600">
          <Users size={14} className="mr-2 text-gray-400" />
          <span className="font-medium truncate">{campaign.audience}</span>
        </div>
        <div className="flex items-center text-xs text-gray-600">
          <BarChart size={14} className="mr-2 text-gray-400" />
          <span className="font-medium">{campaign.kpiPrimary}</span>
        </div>
      </div>
      
      <div className="mt-6 pt-6 border-t border-gray-100 flex justify-between items-center">
        <div className="flex -space-x-2">
          {campaign.channels.slice(0, 3).map((ch, i) => (
            <div key={i} className="w-6 h-6 rounded-full bg-gray-100 border-2 border-white flex items-center justify-center text-[8px] font-bold text-gray-500">
              {ch[0]}
            </div>
          ))}
          {campaign.channels.length > 3 && (
            <div className="w-6 h-6 rounded-full bg-gray-50 border-2 border-white flex items-center justify-center text-[8px] font-bold text-gray-400">
              +{campaign.channels.length - 3}
            </div>
          )}
        </div>
        <span className="text-[10px] font-bold bg-blue-50 text-blue-600 px-2 py-1 rounded-lg uppercase">
          {campaign.status}
        </span>
      </div>
    </div>
  );

  const CampaignDetail = ({ campaign, onClose }: { campaign: Campaign; onClose: () => void }) => (
    <div className="fixed inset-0 bg-black/20 backdrop-blur-sm z-[100] flex items-center justify-center p-6 animate-in fade-in zoom-in duration-200">
      <div className="bg-white w-full max-w-4xl rounded-[32px] shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        <div className="p-8 border-b border-gray-100 flex justify-between items-center">
          <div className="flex items-center">
            <div 
              className="w-12 h-12 rounded-2xl flex items-center justify-center text-white shadow-xl mr-6"
              style={{ backgroundColor: campaign.color }}
            >
              <Target size={24} />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">{campaign.name}</h2>
              <p className="text-gray-500 text-sm">{campaign.product} • Briefing de Campanha</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-xl transition-colors">
            <Plus className="rotate-45 text-gray-400" size={24} />
          </button>
        </div>
        
        <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
          <div className="grid grid-cols-3 gap-8">
            <div className="col-span-2 space-y-8">
              <section>
                <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4 flex items-center">
                  <Zap size={14} className="mr-2 text-yellow-500" /> Proposta de Valor
                </h4>
                <p className="text-gray-700 leading-relaxed text-lg">{campaign.valueProp}</p>
              </section>

              <section>
                <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4 flex items-center">
                  <Hash size={14} className="mr-2 text-indigo-500" /> Pilares de Conteúdo
                </h4>
                <div className="flex flex-wrap gap-2">
                  {campaign.contentPillars.map((p, i) => (
                    <span key={i} className="px-4 py-2 bg-indigo-50 text-indigo-700 rounded-xl text-sm font-medium">
                      {p}
                    </span>
                  ))}
                </div>
              </section>

              <div className="grid grid-cols-2 gap-8">
                <section>
                  <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4 flex items-center">
                    <Users size={14} className="mr-2 text-blue-500" /> Público Alvo / ICP
                  </h4>
                  <p className="text-sm text-gray-600 bg-gray-50 p-4 rounded-2xl">{campaign.audience}</p>
                </section>
                <section>
                  <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4 flex items-center">
                    <Box size={14} className="mr-2 text-green-500" /> Asset Principal
                  </h4>
                  <p className="text-sm text-gray-600 bg-gray-50 p-4 rounded-2xl">{campaign.mainAsset}</p>
                </section>
              </div>

              <section>
                <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4 flex items-center">
                  <AlertTriangle size={14} className="mr-2 text-red-500" /> Riscos e Planos B
                </h4>
                <p className="text-sm text-gray-600 italic">"{campaign.risks}"</p>
              </section>
            </div>

            <div className="space-y-8">
              <div className="bg-gray-50 rounded-3xl p-6 space-y-6">
                <div>
                  <h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-3">KPI Primário</h4>
                  <div className="text-3xl font-bold text-gray-900">{Object.values(campaign.kpiTargets)[0]}</div>
                  <div className="text-xs text-gray-500 mt-1">{campaign.kpiPrimary} planejados</div>
                </div>
                
                <div>
                  <h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-3">Canais de Distribuição</h4>
                  <div className="flex flex-wrap gap-2">
                    {campaign.channels.map((ch, i) => (
                      <span key={i} className="px-3 py-1 bg-white border border-gray-200 rounded-lg text-xs font-semibold text-gray-600">
                        {ch}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-3">Cronograma Macro</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs">
                      <span className="text-gray-500">Início:</span>
                      <span className="font-bold text-gray-700">{new Date(campaign.startDate).toLocaleDateString()}</span>
                    </div>
                    <div className="flex justify-between text-xs">
                      <span className="text-gray-500">Fim:</span>
                      <span className="font-bold text-gray-700">{new Date(campaign.endDate).toLocaleDateString()}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <header className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold text-gray-900 tracking-tight">Biblioteca de Campanhas</h2>
          <p className="text-gray-500 mt-1">Briefings e diretrizes estratégicas para o Q1.</p>
        </div>
        <button className="bg-white border border-gray-200 p-3 rounded-2xl shadow-sm hover:shadow-md transition-all text-gray-600">
          <Plus size={24} />
        </button>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {campaigns.map(c => (
          <BriefCard key={c.id} campaign={c} />
        ))}
        <div className="border-2 border-dashed border-gray-200 rounded-3xl flex flex-col items-center justify-center p-12 text-gray-400 hover:border-blue-200 hover:text-blue-400 transition-all cursor-pointer group">
          <div className="w-12 h-12 rounded-full bg-gray-50 flex items-center justify-center mb-4 group-hover:bg-blue-50">
            <Plus size={24} />
          </div>
          <span className="text-sm font-semibold tracking-wide">Criar Nova Campanha</span>
        </div>
      </div>

      {selectedCampaign && (
        <CampaignDetail 
          campaign={selectedCampaign} 
          onClose={() => setSelectedCampaign(null)} 
        />
      )}
    </div>
  );
};

export default CampaignsPage;
