import React from 'react';
import { Home, ReceiptText, Truck, ShieldCheck, User } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  activeTab?: string;
  onTabChange?: (tab: string) => void;
  hideHeader?: boolean;
}

export const Layout: React.FC<LayoutProps> = ({ children, activeTab = 'home', onTabChange, hideHeader = false }) => {
  return (
    <div className="min-h-screen flex flex-col bg-[#F7F8FA] font-sans max-w-[500px] mx-auto shadow-2xl relative">
      {/* Mini Program Header */}
      {!hideHeader && (
        <header className="sticky top-0 z-50 bg-white px-4 py-4 flex items-center justify-between border-b border-slate-50">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white shadow-lg shadow-primary/20">
              <ReceiptText size={18} />
            </div>
            <h1 className="text-slate-900 text-base font-bold tracking-tight">订餐管理小程序</h1>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-400">
              <User size={18} />
            </div>
          </div>
        </header>
      )}

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col overflow-x-hidden">
        {children}
      </main>

      {/* Bottom Tab Bar - Classic Mini Program Style */}
      <nav className="sticky bottom-0 bg-white/80 backdrop-blur-md border-t border-slate-100 grid grid-cols-4 py-2 px-2 z-50 pb-safe">
        <button 
          onClick={() => onTabChange?.('home')}
          className={`flex flex-col items-center gap-1 transition-all ${activeTab === 'home' ? 'text-primary' : 'text-slate-400'}`}
        >
          <Home size={22} strokeWidth={activeTab === 'home' ? 2.5 : 2} />
          <span className="text-[10px] font-bold">首页</span>
        </button>
        <button 
          onClick={() => onTabChange?.('order')}
          className={`flex flex-col items-center gap-1 transition-all ${activeTab === 'order' ? 'text-primary' : 'text-slate-400'}`}
        >
          <ReceiptText size={22} strokeWidth={activeTab === 'order' ? 2.5 : 2} />
          <span className="text-[10px] font-bold">订餐</span>
        </button>
        <button 
          onClick={() => onTabChange?.('admin')}
          className={`flex flex-col items-center gap-1 transition-all ${activeTab === 'admin' ? 'text-primary' : 'text-slate-400'}`}
        >
          <Truck size={22} strokeWidth={activeTab === 'admin' ? 2.5 : 2} />
          <span className="text-[10px] font-bold">配送</span>
        </button>
        <button 
          onClick={() => onTabChange?.('finance')}
          className={`flex flex-col items-center gap-1 transition-all ${activeTab === 'finance' ? 'text-primary' : 'text-slate-400'}`}
        >
          <ShieldCheck size={22} strokeWidth={activeTab === 'finance' ? 2.5 : 2} />
          <span className="text-[10px] font-bold">财务</span>
        </button>
      </nav>
    </div>
  );
};
