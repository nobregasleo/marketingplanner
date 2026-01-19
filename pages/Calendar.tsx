
import React, { useState } from 'react';
import { Task, Campaign, Status } from '../types';
// Add Plus to imports
import { 
  ChevronLeft, 
  ChevronRight, 
  Filter, 
  MoreHorizontal,
  Mail,
  Share2,
  FileText,
  Monitor,
  Layout,
  BookOpen,
  Plus
} from 'lucide-react';

interface Props {
  tasks: Task[];
  campaigns: Campaign[];
  onUpdateTask: (id: string, updates: Partial<Task>) => void;
}

const CalendarPage: React.FC<Props> = ({ tasks, campaigns, onUpdateTask }) => {
  const [view, setView] = useState<'monthly' | 'weekly'>('monthly');
  const [currentMonth, setCurrentMonth] = useState(0); // 0 = Jan 2024

  const monthNames = ["Janeiro", "Fevereiro", "Março"];
  const daysInMonth = [31, 29, 31]; // 2024 is leap year
  const firstDayOfMonth = [0, 3, 4]; // Days of the week offset for Jan, Feb, Mar 2024

  const getIconForType = (type: string) => {
    switch (type) {
      case 'email': return <Mail size={12} />;
      case 'post': return <Share2 size={12} />;
      case 'artigo': return <FileText size={12} />;
      case 'banner': return <Monitor size={12} />;
      case 'LP': return <Layout size={12} />;
      default: return <BookOpen size={12} />;
    }
  };

  const getStatusColor = (status: Status) => {
    switch (status) {
      case 'Publicado': return 'bg-green-50 text-green-700 border-green-100';
      case 'Aprovado': return 'bg-blue-50 text-blue-700 border-blue-100';
      case 'Em criação': return 'bg-yellow-50 text-yellow-700 border-yellow-100';
      default: return 'bg-gray-50 text-gray-500 border-gray-100';
    }
  };

  const renderMonthlyView = () => {
    const days = [];
    const totalDays = daysInMonth[currentMonth];
    const offset = firstDayOfMonth[currentMonth];
    
    // Previous month placeholder
    for (let i = 0; i < offset; i++) {
      days.push(<div key={`prev-${i}`} className="h-32 bg-gray-50/50 border border-gray-100"></div>);
    }

    // Current month days
    for (let day = 1; day <= totalDays; day++) {
      const dateStr = `2024-0${currentMonth + 1}-${day.toString().padStart(2, '0')}`;
      const dayTasks = tasks.filter(t => t.date === dateStr);
      
      days.push(
        <div key={day} className="h-40 bg-white border border-gray-100 p-2 overflow-y-auto custom-scrollbar group hover:shadow-inner transition-all">
          <div className="flex justify-between items-center mb-2">
            <span className={`text-xs font-bold ${dayTasks.length > 0 ? 'text-gray-900' : 'text-gray-400'}`}>{day}</span>
            {dayTasks.length > 0 && <span className="text-[10px] font-bold text-blue-500">{dayTasks.length} itens</span>}
          </div>
          <div className="space-y-1">
            {dayTasks.map(task => (
              <div 
                key={task.id}
                draggable
                className="p-1.5 rounded-lg border border-gray-100 bg-white shadow-sm cursor-grab active:cursor-grabbing hover:border-blue-200 transition-colors"
              >
                <div className="flex items-center space-x-1.5 mb-1">
                  <span className="text-gray-400">{getIconForType(task.type)}</span>
                  <span className="text-[10px] font-bold text-gray-800 truncate">{task.title}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className={`text-[8px] font-bold px-1.5 py-0.5 rounded-full uppercase ${getStatusColor(task.status)}`}>
                    {task.status.split(' ')[0]}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    }

    return (
      <div className="grid grid-cols-7 border-t border-l border-gray-200 rounded-3xl overflow-hidden shadow-sm">
        {['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'].map(d => (
          <div key={d} className="bg-gray-50 border-r border-b border-gray-200 p-3 text-center text-[10px] font-bold text-gray-400 uppercase tracking-widest">
            {d}
          </div>
        ))}
        {days}
      </div>
    );
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <header className="flex flex-col md:flex-row md:items-end justify-between space-y-4 md:space-y-0">
        <div>
          <h2 className="text-3xl font-bold text-gray-900 tracking-tight">Calendário Operacional</h2>
          <p className="text-gray-500 mt-1">Gestão micro de execuções semanais e mensais.</p>
        </div>
        
        <div className="flex items-center space-x-4 bg-white p-1 rounded-2xl shadow-sm border border-gray-100">
          <button 
            onClick={() => setView('weekly')}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${view === 'weekly' ? 'bg-blue-600 text-white shadow-md' : 'text-gray-500 hover:text-gray-700'}`}
          >
            Semanal
          </button>
          <button 
            onClick={() => setView('monthly')}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${view === 'monthly' ? 'bg-blue-600 text-white shadow-md' : 'text-gray-500 hover:text-gray-700'}`}
          >
            Mensal
          </button>
        </div>
      </header>

      <div className="bg-white rounded-[32px] border border-gray-200 p-6 shadow-sm">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-6">
            <h3 className="text-2xl font-bold text-gray-900">{monthNames[currentMonth]} 2024</h3>
            <div className="flex space-x-2">
              <button 
                onClick={() => setCurrentMonth(Math.max(0, currentMonth - 1))}
                className="p-2 hover:bg-gray-100 rounded-xl transition-colors disabled:opacity-30"
                disabled={currentMonth === 0}
              >
                <ChevronLeft size={20} />
              </button>
              <button 
                onClick={() => setCurrentMonth(Math.min(2, currentMonth + 1))}
                className="p-2 hover:bg-gray-100 rounded-xl transition-colors disabled:opacity-30"
                disabled={currentMonth === 2}
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            <button className="flex items-center space-x-2 text-sm text-gray-500 hover:text-gray-700 font-medium px-4 py-2 rounded-xl border border-gray-200">
              <Filter size={16} />
              <span>Filtros</span>
            </button>
            <button className="flex items-center space-x-2 bg-gray-900 text-white px-5 py-2 rounded-xl text-sm font-medium hover:bg-black transition-all shadow-md">
              <Plus size={18} />
              <span>Agendar Item</span>
            </button>
          </div>
        </div>

        {view === 'monthly' ? renderMonthlyView() : (
          <div className="py-20 text-center bg-gray-50 rounded-3xl border border-dashed border-gray-200">
            <p className="text-gray-400 font-medium">Visualização semanal em desenvolvimento...</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default CalendarPage;
