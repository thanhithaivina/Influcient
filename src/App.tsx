import { useState } from 'react';
import { Page } from './types';
import Dashboard from './components/Dashboard';
import Analyzer from './components/Analyzer';
import Quiz from './components/Quiz';
import Pathfinder from './components/Pathfinder';
import { Compass, Home } from 'lucide-react';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('dashboard');

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard': return <Dashboard onNavigate={setCurrentPage} />;
      case 'analyzer': return <Analyzer />;
      case 'quiz': return <Quiz />;
      case 'pathfinder': return <Pathfinder />;
      default: return <Dashboard onNavigate={setCurrentPage} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans selection:bg-indigo-100 selection:text-indigo-900">
      <nav className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div 
              className="flex items-center gap-2 cursor-pointer group"
              onClick={() => setCurrentPage('dashboard')}
            >
              <div className="w-8 h-8 bg-indigo-600 text-white rounded-lg flex items-center justify-center group-hover:bg-indigo-700 transition-colors">
                <Compass className="w-5 h-5" />
              </div>
              <span className="font-bold text-xl text-slate-900 tracking-tight">Dẫn Lối</span>
            </div>
            
            <div className="flex gap-1 md:gap-2">
              <NavButton 
                active={currentPage === 'dashboard'} 
                onClick={() => setCurrentPage('dashboard')}
                icon={<Home className="w-4 h-4" />}
                label="Trang chủ"
              />
              <NavButton 
                active={currentPage === 'analyzer'} 
                onClick={() => setCurrentPage('analyzer')}
                label="Giải mã"
              />
              <NavButton 
                active={currentPage === 'quiz'} 
                onClick={() => setCurrentPage('quiz')}
                label="Trắc nghiệm"
              />
              <NavButton 
                active={currentPage === 'pathfinder'} 
                onClick={() => setCurrentPage('pathfinder')}
                label="Lộ trình"
              />
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        {renderPage()}
      </main>
    </div>
  );
}

function NavButton({ active, onClick, icon, label }: any) {
  return (
    <button
      onClick={onClick}
      className={`px-3 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2 ${
        active 
          ? 'bg-slate-100 text-slate-900' 
          : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
      }`}
    >
      {icon}
      <span className="hidden md:inline">{label}</span>
    </button>
  );
}
