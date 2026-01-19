
import React, { useState } from 'react';
import { Task } from '../types';
import { Share2, Mail, FileText, Monitor, Link as LinkIcon, ExternalLink } from 'lucide-react';

interface Props {
  tasks: Task[];
}

const ChannelPlanPage: React.FC<Props> = ({ tasks }) => {
  const [activeChannel, setActiveChannel] = useState('Social');

  const channels = [
    { id: 'Social', label: 'Redes Sociais', icon: <Share2 size={18} /> },
    { id: 'Email', label: 'Email Marketing', icon: <Mail size={18} /> },
    { id: 'Blog', label: 'Artigos/Blog', icon: <FileText size={18} /> },
    { id: 'In-App', label: 'Banners In-App', icon: <Monitor size={18} /> },
  ];

  const filteredTasks = tasks.filter(t => {
    if (activeChannel === 'Social') return t.channel === 'LinkedIn' || t.channel === 'Twitter' || t.channel === 'Instagram';
    if (activeChannel === 'Blog') return t.type === 'artigo';
    return t.channel.includes(activeChannel);
  });

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <header>
        <h2 className="text-3xl font-bold text-gray-900 tracking-tight">Planos por Canal</h2>
        <p className="text-gray-500 mt-1">Execução detalhada e links de assets por ponto de contato.</p>
      </header>

      <div className="flex space-x-4 mb-4">
        {channels.map(ch => (
          <button
            key={ch.id}
            onClick={() => setActiveChannel(ch.id)}
            className={`flex items-center space-x-3 px-6 py-4 rounded-3xl border transition-all ${
              activeChannel === ch.id 
                ? 'bg-white border-blue-200 shadow-md text-blue-600 scale-[1.02]' 
                : 'bg-white border-gray-100 text-gray-500 hover:border-gray-200'
            }`}
          >
            {ch.icon}
            <span className="font-semibold">{ch.label}</span>
          </button>
        ))}
      </div>

      <div className="bg-white rounded-[32px] border border-gray-200 shadow-sm overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-50 text-gray-500 uppercase text-[10px] font-bold tracking-widest">
            <tr>
              <th className="px-8 py-4">Data</th>
              <th className="px-8 py-4">Título / Tema</th>
              <th className="px-8 py-4">Formato</th>
              <th className="px-8 py-4">Responsável</th>
              <th className="px-8 py-4">Asset</th>
              <th className="px-8 py-4">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filteredTasks.length > 0 ? filteredTasks.map(task => (
              <tr key={task.id} className="hover:bg-gray-50 transition-colors group">
                <td className="px-8 py-6 text-sm text-gray-500 font-medium">
                  {new Date(task.date).toLocaleDateString()}
                </td>
                <td className="px-8 py-6">
                  <div className="font-semibold text-gray-900">{task.title}</div>
                  <div className="text-xs text-gray-400 mt-0.5">{task.product}</div>
                </td>
                <td className="px-8 py-6">
                  <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider">
                    {task.type}
                  </span>
                </td>
                <td className="px-8 py-6 text-sm text-gray-600 font-medium">{task.owner}</td>
                <td className="px-8 py-6">
                  <button className="text-blue-500 hover:text-blue-700 flex items-center space-x-1">
                    <LinkIcon size={14} />
                    <span className="text-xs font-semibold">Asset</span>
                  </button>
                </td>
                <td className="px-8 py-6">
                  <span className={`px-3 py-1.5 rounded-xl text-[10px] font-bold uppercase tracking-wider ${
                    task.status === 'Publicado' ? 'bg-green-50 text-green-700' : 'bg-yellow-50 text-yellow-700'
                  }`}>
                    {task.status}
                  </span>
                </td>
              </tr>
            )) : (
              <tr>
                <td colSpan={6} className="px-8 py-20 text-center text-gray-400 italic">
                  Nenhuma atividade agendada para este canal no momento.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ChannelPlanPage;
