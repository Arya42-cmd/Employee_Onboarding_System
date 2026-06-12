import React, { useState } from 'react';
import { 
  Settings, 
  ShieldCheck, 
  History, 
  Users, 
  SlidersHorizontal, 
  RefreshCcw, 
  Compass, 
  CheckCircle,
  HelpCircle,
  Trash
} from 'lucide-react';
import { AuditLog, Employee } from '../types';

interface AdminConsoleProps {
  auditLogs: AuditLog[];
  employees: Employee[];
  onAddAuditLog: (event: string, category: string, status: AuditLog['status']) => void;
}

export default function AdminConsole({
  auditLogs,
  employees,
  onAddAuditLog
}: AdminConsoleProps) {
  
  // Settings values
  const [ingestThrottling, setIngestThrottling] = useState(50);
  const [matchWeight, setMatchWeight] = useState(85);
  const [autoEmailNotify, setAutoEmailNotify] = useState(true);
  const [ipWhitelist, setIpWhitelist] = useState('182.74.88.0/24');
  const [savingSettings, setSavingSettings] = useState(false);
  const [savedSuccessMsg, setSavedSuccessMsg] = useState('');

  const triggerSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    setSavingSettings(true);
    setTimeout(() => {
      setSavingSettings(false);
      setSavedSuccessMsg('Security configurations filed to system database.');
      onAddAuditLog(
        `Workspace policies updated: Ingest Throttle=${ingestThrottling} CV/min, Alignment Threshold=${matchWeight}%`,
        'Admin Settings',
        'Success'
      );
      setTimeout(() => setSavedSuccessMsg(''), 2000);
    }, 1000);
  };

  return (
    <div className="space-y-6 font-sans select-none" id="admin-console-view">
      
      {/* Title Header */}
      <div>
        <h1 className="text-xl font-bold font-sans tracking-tight text-white flex items-center gap-2">
          <span>Admin Console & Security Vault</span>
          <span className="text-xs bg-red-950/40 text-red-400 border border-red-900/30 px-2.5 py-0.5 rounded-full font-mono uppercase font-normal">
            ROOT COMMAND
          </span>
        </h1>
        <p className="text-xs text-zinc-400 mt-1">
          Monitor chronological system telemetry, manage authorized recruiters, and adjust ingestion policies.
        </p>
      </div>

      {/* Grid splits */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column (2/3 width): Telemetry Logs */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Audit Logs table list */}
          <div className="bg-[#0d1117] border border-zinc-800 p-5 rounded-xl">
            <div className="flex items-center justify-between pb-3.5 border-b border-zinc-800 mb-4">
              <div className="flex items-center gap-2">
                <History className="w-4 h-4 text-zinc-400 animate-pulse" />
                <h3 className="text-xs font-semibold text-white uppercase tracking-wider">Chronological Security Audit Logs</h3>
              </div>
              <span className="text-[10px] font-mono text-zinc-500 uppercase">TELEMETRY POOL: ACTIVE</span>
            </div>

            <div className="overflow-x-auto border border-zinc-900 rounded-lg max-h-[500px] overflow-y-auto pr-1">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-[#12161f] border-b border-zinc-800 text-[10px] font-mono text-zinc-500 uppercase">
                    <th className="p-3">Timestamp / IP</th>
                    <th className="p-3">Triggering User</th>
                    <th className="p-3">Action Event</th>
                    <th className="p-3 text-right">Integrity</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-900 font-mono text-[11px] text-zinc-300">
                  {auditLogs.map((log) => (
                    <tr key={log.id} className="hover:bg-zinc-950/20 text-zinc-300">
                      <td className="p-3">
                        <p className="text-zinc-200">{log.timestamp.split(' ')[1] || log.timestamp}</p>
                        <span className="text-[10px] text-zinc-500 font-mono italic">{log.ipAddress}</span>
                      </td>
                      <td className="p-3 text-zinc-440 font-semibold">{log.user.split('@')[0]}</td>
                      <td className="p-3 max-w-sm truncate whitespace-pre-wrap" title={log.event}>
                        <span className="text-zinc-500 uppercase text-[9px] mr-1 mr-1.5 px-1 bg-zinc-950 rounded font-bold border border-zinc-900 leading-none inline-block">
                          {log.category}
                        </span>
                        {log.event}
                      </td>
                      <td className="p-3 text-right">
                        <span className={`text-[9px] px-1.5 py-0.5 rounded uppercase font-bold tracking-wider ${
                          log.status === 'Success' 
                            ? 'bg-emerald-950/80 text-emerald-400 border border-emerald-900/40' 
                            : 'bg-amber-950/80 text-amber-400 border border-amber-900/40'
                        }`}>
                          {log.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

          </div>

        </div>

        {/* Right Column (1/3 width): Configuration & Operators */}
        <div className="space-y-6">
          
          {/* Policy Settings card form */}
          <div className="bg-[#0d1117] border border-zinc-805 p-5 rounded-xl">
            <h3 className="text-xs font-semibold text-white uppercase tracking-wider pb-3 border-b border-zinc-808 mb-4 flex items-center gap-1.5">
              <SlidersHorizontal className="w-4 h-4 text-zinc-400" />
              <span>Ingestion & Policy Rules</span>
            </h3>

            <form onSubmit={triggerSaveSettings} className="space-y-4 text-xs font-sans text-zinc-300">
              
              {/* Slider 1 */}
              <div className="space-y-2">
                <div className="flex justify-between items-center font-mono">
                  <span className="text-zinc-400">CV Ingest Rate Limit:</span>
                  <span className="text-white font-bold">{ingestThrottling} / min</span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="150"
                  value={ingestThrottling}
                  onChange={(e) => setIngestThrottling(Number(e.target.value))}
                  className="w-full accent-blue-500 cursor-pointer"
                />
                <p className="text-[10px] text-zinc-500 font-mono">Throttles mass Naukri CV sweeps to avoid database limits.</p>
              </div>

              {/* Slider 2 */}
              <div className="space-y-2">
                <div className="flex justify-between items-center font-mono">
                  <span className="text-zinc-400">Match Weight Limit:</span>
                  <span className="text-white font-bold">{matchWeight}% Threshold</span>
                </div>
                <input
                  type="range"
                  min="50"
                  max="95"
                  value={matchWeight}
                  onChange={(e) => setMatchWeight(Number(e.target.value))}
                  className="w-full accent-blue-500 cursor-pointer"
                />
                <p className="text-[10px] text-zinc-500 font-mono">Suggested matching standards overlap criteria indexing.</p>
              </div>

              {/* Input field list whitelists */}
              <div className="space-y-1.5">
                <label className="block text-[11px] font-semibold text-zinc-400 uppercase tracking-wide">Hub Access Whitelist Range</label>
                <input
                  type="text"
                  value={ipWhitelist}
                  onChange={(e) => setIpWhitelist(e.target.value)}
                  placeholder="182.74.88.0/24"
                  className="w-full bg-[#161b22] border border-zinc-800 text-xs text-white rounded-lg px-3 py-2 font-mono focus:outline-none focus:border-blue-500"
                />
              </div>

              {/* Boolean switch toggle */}
              <label className="flex items-center gap-2.5 p-2 bg-[#12161f]/50 border border-zinc-850 rounded-lg cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={autoEmailNotify}
                  onChange={(e) => setAutoEmailNotify(e.target.checked)}
                />
                <span className="text-xs text-zinc-400">Automate encrypted credential dispatch mail.</span>
              </label>

              {savedSuccessMsg && (
                <div className="bg-emerald-950/30 border border-emerald-900/40 p-2.5 rounded-lg text-xs text-emerald-400 flex gap-2 items-center" id="admin-settings-success">
                  <CheckCircle className="w-4 h-4 text-emerald-400" />
                  <span>{savedSuccessMsg}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={savingSettings}
                className="w-full bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs py-2 px-4 rounded-lg cursor-pointer transition-colors"
                id="btn-save-admin-settings"
              >
                {savingSettings ? 'Writing to cluster...' : 'Apply Workspace Configs'}
              </button>

            </form>
          </div>

          {/* Active Administrators / Operators list */}
          <div className="bg-[#0d1117] border border-zinc-805 p-5 rounded-xl">
            <h3 className="text-xs font-semibold text-white uppercase tracking-wider pb-3 border-b border-zinc-805 mb-4 flex items-center gap-2">
              <Users className="w-4 h-4 text-zinc-400" />
              <span>Workspace Operators</span>
            </h3>

            <div className="space-y-3">
              {employees.slice(0, 3).map((emp) => (
                <div key={emp.id} className="bg-zinc-950/40 p-2.5 border border-zinc-900 rounded-lg flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <div className="w-7 h-7 bg-blue-950 text-blue-400 rounded-full font-bold flex items-center justify-center text-xs uppercase border border-blue-900/40 shrink-0">
                      {emp.name.charAt(0)}
                    </div>
                    <div className="leading-tight">
                      <p className="text-xs font-semibold text-white">{emp.name}</p>
                      <span className="text-[9px] text-zinc-500 font-mono uppercase font-bold tracking-wider">{emp.role.split(' ')[0]} Administrator</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-1 font-mono text-[9px] text-emerald-400 bg-emerald-950/60 border border-emerald-900/40 px-1.5 rounded uppercase">
                    <span className="w-1 h-1 bg-emerald-400 rounded-full animate-ping"></span>
                    <span>ONLINE</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
