import ChatInterface from '@/components/ChatInterface';
import { LayoutDashboard, MessageSquare, Settings, Users, PieChart } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex h-screen bg-gray-100 overflow-hidden font-sans">

      {/* Sidebar */}
      <div className="w-16 md:w-64 bg-gradient-to-b from-slate-900 to-slate-950 text-white flex flex-col flex-shrink-0 transition-all duration-300 border-r border-slate-800/50">
        <div className="p-4 flex items-center justify-center md:justify-start space-x-3 border-b border-slate-800/50 h-16">
          <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-violet-600 rounded-xl flex items-center justify-center font-bold text-white shadow-lg shadow-indigo-500/20">
            H
          </div>
          <span className="font-bold text-lg hidden md:block tracking-tight text-slate-100">Helix Support</span>
        </div>

        <nav className="flex-1 py-6 space-y-1.5 px-3">
          <NavItem icon={<LayoutDashboard size={20} />} label="Dashboard" />
          <NavItem icon={<MessageSquare size={20} />} label="Conversations" active />
          <NavItem icon={<Users size={20} />} label="Customers" />
          <NavItem icon={<PieChart size={20} />} label="Analytics" />
          <div className="pt-4 mt-4 border-t border-slate-800/50">
            <NavItem icon={<Settings size={20} />} label="Settings" />
          </div>
        </nav>

        <div className="p-4 border-t border-slate-800/50">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-500 to-violet-500 p-[1px] shadow-sm">
              <div className="w-full h-full rounded-full bg-slate-900 flex items-center justify-center text-xs font-medium text-indigo-300">JD</div>
            </div>
            <div className="hidden md:block">
              <p className="text-sm font-medium text-slate-200">Jane Doe</p>
              <p className="text-xs text-slate-500">Support Agent</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 bg-gray-50/50">
        <ChatInterface />
      </div>
    </div>
  );
}

function NavItem({ icon, label, active = false }: { icon: React.ReactNode, label: string, active?: boolean }) {
  return (
    <div className={`
      flex items-center px-3 py-2.5 rounded-xl cursor-pointer transition-all duration-300 group
      ${active
        ? 'bg-white/5 backdrop-blur-sm text-indigo-300 border border-white/5 shadow-[0_0_15px_-3px_rgba(99,102,241,0.15)]'
        : 'text-slate-400 hover:bg-white/5 hover:text-slate-200 hover:shadow-sm'
      }
    `}>
      <span className={`transition-colors duration-300 ${active ? 'text-indigo-400' : 'text-slate-500 group-hover:text-slate-300'}`}>
        {icon}
      </span>
      <span className="ml-3 text-sm font-medium hidden md:block tracking-wide">{label}</span>
      {active && <div className="ml-auto w-1.5 h-1.5 rounded-full bg-indigo-400 hidden md:block shadow-[0_0_8px_rgba(129,140,248,0.8)] animate-pulse"></div>}
    </div>
  );
}
