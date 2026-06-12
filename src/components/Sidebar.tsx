import React from 'react';
import { 
  BarChart4, 
  Users, 
  FileCheck, 
  Calendar, 
  FileDown, 
  Settings, 
  LogOut,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  Building2
} from 'lucide-react';

interface SidebarProps {
  currentTab: string;
  onChangeTab: (tab: string) => void;
  collapsed: boolean;
  onToggleCollapse: () => void;
  currentUser: { name: string; email: string; role: string } | null;
  onLogout: () => void;
}

export default function Sidebar({
  currentTab,
  onChangeTab,
  collapsed,
  onToggleCollapse,
  currentUser,
  onLogout
}: SidebarProps) {

  const menuItems = [
    {
      id: 'overview',
      label: 'Overview',
      icon: BarChart4,
      desc: 'Status dashboard'
    },
    {
      id: 'pipeline',
      label: 'Candidates',
      icon: Users,
      desc: 'Hiring pipeline'
    },
    {
      id: 'import',
      label: 'Import Candidates',
      icon: FileDown,
      desc: 'Upload resume CSV'
    },
    {
      id: 'interviews',
      label: 'Interviews',
      icon: Calendar,
      desc: 'Interview schedules'
    },
    {
      id: 'vault',
      label: 'Documents',
      icon: FileCheck,
      desc: 'Onboarding documents'
    },
    {
      id: 'admin',
      label: 'Admin Panel',
      icon: Settings,
      desc: 'Logs and settings'
    }
  ];

  return (
    <div 
      className={`bg-[#0b0e14] border-r border-zinc-800 flex flex-col justify-between h-screen transition-all duration-300 select-none ${
        collapsed ? 'w-20' : 'w-64'
      }`}
      id="app-sidebar"
    >
      {/* Brand Header */}
      <div>
        <div className="p-4 border-b border-zinc-800/80 flex items-center justify-between">
          {!collapsed ? (
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-tr from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center text-white font-extrabold font-mono text-sm shadow-md shadow-blue-900/10">
                T
              </div>
              <div>
                <h2 className="text-sm font-bold text-white tracking-wide">TalentOS</h2>
              </div>
            </div>
          ) : (
            <div className="mx-auto w-8 h-8 bg-gradient-to-tr from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center text-white font-extrabold font-mono text-sm">
              T
            </div>
          )}

          <button 
            onClick={onToggleCollapse} 
            className="text-zinc-500 hover:text-white p-1 rounded bg-[#161b22] hover:bg-zinc-800 transition-colors"
            id="btn-sidebar-collapse-toggle"
          >
            {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          </button>
        </div>

        {/* Menu Items */}
        <nav className="p-3 space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentTab === item.id || (item.id === 'pipeline' && currentTab === 'candidate-profile');
            return (
              <button
                key={item.id}
                onClick={() => onChangeTab(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left transition-all group ${
                  isActive 
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/10' 
                    : 'text-zinc-400 hover:text-white hover:bg-zinc-800/50'
                }`}
                id={`sidebar-tab-${item.id}`}
              >
                <Icon className={`w-5 h-5 shrink-0 transition-transform group-hover:scale-105 ${
                  isActive ? 'text-white' : 'text-zinc-400'
                }`} />
                {!collapsed && (
                  <div className="leading-none">
                    <p className="text-xs font-semibold">{item.label}</p>
                    <p className={`text-[9px] font-mono mt-0.5 ${isActive ? 'text-blue-200' : 'text-zinc-500 group-hover:text-zinc-400'}`}>
                      {item.desc}
                    </p>
                  </div>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Operator User Profile */}
      <div className="p-3 border-t border-zinc-800/80 bg-zinc-950/40">
        {!collapsed ? (
          <div className="space-y-3">
            <div className="flex items-center gap-2.5 p-1 rounded bg-zinc-900/60 border border-zinc-800/30">
              <div className="w-8 h-8 rounded bg-gradient-to-br from-[#0284c7] to-[#4f46e5] text-white flex items-center justify-center font-bold text-xs uppercase shadow-sm">
                {currentUser?.name.charAt(0) || 'S'}
              </div>
              <div className="overflow-hidden">
                <p className="text-xs font-semibold text-white truncate">{currentUser?.name || 'Sowmya Rajan'}</p>
                <div className="flex items-center gap-1 mt-0.5">
                  <ShieldCheck className="w-3 h-3 text-blue-400" />
                  <p className="text-[9px] font-mono text-zinc-500 truncate uppercase">{currentUser?.role || 'Lead Recruiter'}</p>
                </div>
              </div>
            </div>

            <button
              onClick={onLogout}
              className="w-full flex items-center justify-center gap-2 px-3 py-2 text-xs font-medium text-red-400 hover:text-white hover:bg-red-950/20 rounded-lg border border-red-950/20 hover:border-red-900/40 transition-all cursor-pointer"
              id="sidebar-btn-logout"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Terminate Session</span>
            </button>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-2">
            <div className="w-8 h-8 rounded bg-zinc-800 flex items-center justify-center font-bold text-xs text-white uppercase">
              {currentUser?.name.charAt(0) || 'S'}
            </div>
            <button
              onClick={onLogout}
              className="p-2 text-red-400 hover:text-white hover:bg-red-950/20 rounded-lg transition-colors cursor-pointer"
              title="Terminate Session"
              id="sidebar-btn-logout-collapsed"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
