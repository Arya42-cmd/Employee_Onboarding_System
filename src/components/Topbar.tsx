import React, { useState } from 'react';
import { 
  Search, 
  Bell, 
  Globe2, 
  Terminal, 
  HelpCircle, 
  Cpu, 
  Check, 
  RefreshCcw,
  CheckCircle,
  AlertTriangle
} from 'lucide-react';
import { Notification } from '../types';

interface TopbarProps {
  notifications: Notification[];
  onMarkNotificationAsRead: (id: string) => void;
  onClearNotifications: () => void;
  currentUser: { name: string; email: string; role: string } | null;
  selectedHub: string;
  onChangeHub: (hub: string) => void;
}

export default function Topbar({
  notifications,
  onMarkNotificationAsRead,
  onClearNotifications,
  currentUser,
  selectedHub,
  onChangeHub
}: TopbarProps) {
  const [showNotifications, setShowNotifications] = useState(false);
  const [syncState, setSyncState] = useState<'idle' | 'syncing' | 'synced'>('idle');
  const unreadCount = notifications.filter(n => n.unread).length;

  const triggerMockSync = () => {
    setSyncState('syncing');
    setTimeout(() => {
      setSyncState('synced');
      setTimeout(() => setSyncState('idle'), 2000);
    }, 1500);
  };

  return (
    <header className="bg-[#0b0e14]/90 backdrop-blur-md border-b border-zinc-800 h-16 flex items-center justify-between px-6 sticky top-0 z-30 select-none" id="app-topbar">
      
      {/* Search & Location Info */}
      <div className="flex items-center gap-4 w-1/3">
        <div className="relative w-full max-w-sm">
          <Search className="w-4 h-4 text-zinc-500 absolute left-3 top-2.5" />
          <input
            type="text"
            placeholder="Search candidates, employee logs, files..."
            className="w-full bg-[#161b22] border border-zinc-800 focus:border-blue-500 text-xs text-white rounded-lg pl-9 pr-4 py-2 focus:outline-none transition-colors"
            id="topbar-search-input"
          />
        </div>
      </div>

      {/* Center Operations / Inbound status */}
      <div className="hidden lg:flex items-center gap-3 bg-zinc-950/40 border border-zinc-800/40 rounded-full py-1 px-3.5">
        <Cpu className="w-3.5 h-3.5 text-blue-400" />
        <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-wider">
          Node-Chennai Active:
        </span>
        <span className="text-[10px] font-mono font-semibold text-emerald-400">
          TLS_OK_200
        </span>
        <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></span>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-4">
        
        {/* Sync trigger button */}
        <button
          onClick={triggerMockSync}
          className="p-2 text-zinc-400 hover:text-white rounded-lg hover:bg-zinc-800 transition-colors relative"
          title="Force Sync with National Cloud Repository"
          id="btn-sync-databases"
        >
          <RefreshCcw className={`w-4 h-4 ${syncState === 'syncing' ? 'animate-spin text-blue-400' : ''}`} />
          {syncState === 'synced' && (
            <span className="absolute -top-1 -right-1 bg-emerald-500 text-white text-[8px] rounded-full p-0.5" id="sync-success-badge">
              <Check className="w-2.5 h-2.5" />
            </span>
          )}
        </button>

        {/* Notification bell */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className={`p-2 text-zinc-400 hover:text-white rounded-lg hover:bg-zinc-800 transition-colors relative ${showNotifications ? 'bg-zinc-800 text-white' : ''}`}
            id="btn-notifications-bell"
          >
            <Bell className="w-4 h-4" />
            {unreadCount > 0 && (
              <span className="absolute top-1.5 right-1.5 bg-blue-600 text-[9px] font-bold text-white rounded-full w-4 h-4 flex items-center justify-center border border-[#0b0e14]" id="notification-count-badge">
                {unreadCount}
              </span>
            )}
          </button>

          {/* Notifications Drawer */}
          {showNotifications && (
            <div className="absolute right-0 mt-2.5 w-80 bg-[#161b22] border border-zinc-800 shadow-xl rounded-xl z-50 p-4" id="notifications-drawer">
              <div className="flex items-center justify-between pb-3 border-b border-zinc-800 mb-3">
                <span className="text-xs font-semibold text-white">Live System Logs</span>
                {unreadCount > 0 && (
                  <button 
                    onClick={onClearNotifications} 
                    className="text-[10px] text-zinc-500 hover:text-white transition-colors"
                    id="btn-clear-all-notifications"
                  >
                    Clear all logs
                  </button>
                )}
              </div>

              {notifications.length === 0 ? (
                <div className="text-center py-6 text-zinc-500 text-xs font-sans">
                  No active audit alerts recorded in this epoch.
                </div>
              ) : (
                <div className="space-y-2.5 max-h-60 overflow-y-auto pr-1">
                  {notifications.map((n) => (
                    <div 
                      key={n.id}
                      onClick={() => onMarkNotificationAsRead(n.id)}
                      className={`p-2.5 rounded-lg border text-left cursor-pointer transition-all ${
                        n.unread 
                          ? 'bg-blue-950/20 border-blue-900/30 hover:bg-blue-950/30' 
                          : 'bg-[#0d1117] border-zinc-800/80 grayscale opacity-70 hover:opacity-100 hover:grayscale-0'
                      }`}
                      id={`notification-item-${n.id}`}
                    >
                      <div className="flex gap-2 items-start">
                        {n.type === 'success' && <CheckCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />}
                        {n.type === 'info' && <Cpu className="w-3.5 h-3.5 text-blue-400 shrink-0 mt-0.5" />}
                        {n.type === 'warning' && <AlertTriangle className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />}
                        {n.type === 'error' && <AlertTriangle className="w-3.5 h-3.5 text-red-400 shrink-0 mt-0.5" />}
                        
                        <div className="leading-tight flex-1">
                          <p className="text-xs text-zinc-200">{n.message}</p>
                          <span className="text-[9px] font-mono text-zinc-500 mt-1 block">{n.timestamp}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Support Help */}
        <button
          className="p-2 text-zinc-500 hover:text-white rounded-lg transition-colors hidden md:block"
          title="Access Help Resources"
          id="btn-help-resources"
        >
          <HelpCircle className="w-4 h-4" />
        </button>

      </div>
    </header>
  );
}
