import React from 'react';
import { 
  Users, 
  Calendar, 
  UploadCloud, 
  FileCheck, 
  ArrowRight, 
  CheckCircle, 
  Users2, 
  Clock, 
  TrendingUp,
  Activity,
  ChevronRight,
  ShieldAlert
} from 'lucide-react';
import { Candidate, Interview, ImportJob } from '../types';

interface OverviewProps {
  candidates: Candidate[];
  interviews: Interview[];
  importJobs: ImportJob[];
  onChangeTab: (tab: string) => void;
  onSelectCandidate: (id: string) => void;
  currentUser?: { name: string; email: string; role: string } | null;
}

export default function Overview({
  candidates,
  interviews,
  importJobs,
  onChangeTab,
  onSelectCandidate,
  currentUser
}: OverviewProps) {

  // Computations
  const totalInPipeline = candidates.length;
  const interviewingCount = candidates.filter(c => c.status === 'Interviewing').length;
  const scheduledToday = interviews.filter(i => i.date === '2026-06-12' || i.status === 'scheduled').length;
  const recentImports = importJobs.slice(0, 3);

  const isSupervisor = currentUser?.role === 'Supervisor';
  const isAdmin = currentUser?.role === 'Admin' || currentUser?.role === 'Administrator';
  const displayTitle = isAdmin ? "Admin Operations Overview" : isSupervisor ? "Supervisor Operations Overview" : "HR Operations Overview";
  const displayDesc = isAdmin 
    ? "Dashboard for reviewing security audits, candidate pipelines, and integration status logs." 
    : isSupervisor 
    ? "Dashboard for supervising operational pipelines and coordinating schedules." 
    : "Dashboard for monitoring candidates, scheduling interviews, and tracking employees.";

  return (
    <div className="space-y-8 font-sans max-w-7xl mx-auto">
      
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between pb-6 border-b border-zinc-900">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-white">
            {displayTitle}
          </h1>
          <p className="text-xs text-zinc-400 mt-1">
            {displayDesc}
          </p>
        </div>
      </div>

      {/* KPI Cards (Minimalist Design) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4" id="overview-kpi-grid">
        
        {/* Active Candidates */}
        <div className="bg-[#0b0f17] border border-zinc-900 rounded-xl p-5 hover:border-zinc-800 transition-colors">
          <p className="text-[10px] font-mono font-medium text-zinc-500 uppercase tracking-widest">Active Pipeline</p>
          <div className="flex items-baseline gap-2 mt-2">
            <span className="text-2xl font-bold font-mono text-white">{totalInPipeline}</span>
            <span className="text-[11px] text-emerald-400 font-mono font-medium">+12%</span>
          </div>
          <p className="text-[11px] text-zinc-500 mt-1">candidates in active selection</p>
        </div>

        {/* Today's Interviews */}
        <div className="bg-[#0b0f17] border border-zinc-900 rounded-xl p-5 hover:border-zinc-800 transition-colors">
          <p className="text-[10px] font-mono font-medium text-zinc-500 uppercase tracking-widest">Interviews Today</p>
          <div className="flex items-baseline gap-2 mt-2">
            <span className="text-2xl font-bold font-mono text-white">{scheduledToday}</span>
            <span className="text-[11px] text-zinc-400 font-mono">active</span>
          </div>
          <p className="text-[11px] text-zinc-500 mt-1">scheduled evaluations today</p>
        </div>

        {/* CV Ingest Success */}
        <div className="bg-[#0b0f17] border border-zinc-900 rounded-xl p-5 hover:border-zinc-800 transition-colors">
          <p className="text-[10px] font-mono font-medium text-zinc-500 uppercase tracking-widest">CV Ingest Rate</p>
          <div className="flex items-baseline gap-2 mt-2">
            <span className="text-2xl font-bold font-mono text-white">98.4%</span>
            <span className="text-[11px] text-emerald-400 font-mono">stable</span>
          </div>
          <p className="text-[11px] text-zinc-500 mt-1">successful resume parser rate</p>
        </div>

        {/* Offer Accept Ratio */}
        <div className="bg-[#0b0f17] border border-zinc-900 rounded-xl p-5 hover:border-zinc-800 transition-colors">
          <p className="text-[10px] font-mono font-medium text-zinc-500 uppercase tracking-widest">Accept Ratio</p>
          <div className="flex items-baseline gap-2 mt-2">
            <span className="text-2xl font-bold font-mono text-white">88%</span>
            <span className="text-[11px] text-zinc-400 font-mono">optimal</span>
          </div>
          <p className="text-[11px] text-zinc-500 mt-1">candidate offer conversion</p>
        </div>

      </div>

      {/* Main Grid Splits */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column (2/3 width) - Primary workflows */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Today's Evaluations List */}
          <div className="bg-[#0a0d14] border border-zinc-900 rounded-xl p-6" id="section-today-interviews">
            <div className="flex items-center justify-between pb-4 border-b border-zinc-900 mb-6">
              <h3 className="text-xs font-bold text-zinc-400 uppercase tracking-wider font-mono">Today's Schedule</h3>
              <button 
                onClick={() => onChangeTab('interviews')}
                className="text-xs text-blue-400 hover:text-blue-300 transition-colors font-medium flex items-center gap-1"
                id="overview-link-interviews"
              >
                <span>Schedules</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {interviews.length === 0 ? (
              <div className="text-center py-8 text-zinc-500 text-xs font-mono">No evaluations scheduled for today.</div>
            ) : (
              <div className="space-y-4">
                {interviews.map((interview) => {
                  const candidate = candidates.find(c => c.id === interview.candidateId);
                  return (
                    <div 
                      key={interview.id} 
                      className="flex flex-col sm:flex-row sm:items-center justify-between p-4 bg-[#0e131f]/30 border border-zinc-900 rounded-lg hover:border-zinc-800 transition-colors gap-4"
                    >
                      <div className="flex gap-4 items-center">
                        <div className="text-center sm:text-left shrink-0">
                          <p className="text-sm font-bold font-mono text-white">{interview.time}</p>
                          <p className="text-[10px] text-zinc-500 font-mono mt-0.5">{interview.duration}m duration</p>
                        </div>
                        <div className="w-px h-8 bg-zinc-900 hidden sm:block" />
                        <div>
                          <div className="flex items-center gap-2 flex-wrap">
                            <h4 
                              onClick={() => {
                                if (candidate) {
                                  onSelectCandidate(candidate.id);
                                  onChangeTab('candidate-profile');
                                }
                              }}
                              className="text-xs font-bold text-zinc-200 hover:text-blue-400 hover:underline cursor-pointer transition-colors"
                            >
                              {interview.candidateName}
                            </h4>
                            <span className="text-[9px] bg-zinc-900 text-zinc-400 px-2 py-0.5 rounded-full font-mono">
                              {interview.role}
                            </span>
                          </div>
                          <p className="text-[11px] text-zinc-400 mt-0.5">{interview.roundName}</p>
                        </div>
                      </div>

                      <div className="flex items-center justify-end">
                        <button
                          onClick={() => {
                            if (candidate) {
                              onSelectCandidate(candidate.id);
                              onChangeTab('candidate-profile');
                            }
                          }}
                          className="bg-zinc-900 hover:bg-zinc-800 text-zinc-300 border border-zinc-800/60 px-3 py-1.5 rounded text-[10px] font-mono hover:text-white transition-colors"
                          id={`btn-view-card-${interview.id}`}
                        >
                          View Profile
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
          
          {/* Action Required Items */}
          <div className="bg-[#0a0d14] border border-zinc-900 rounded-xl p-6" id="section-action-required">
            <div className="pb-4 border-b border-zinc-900 mb-6">
              <h3 className="text-xs font-bold text-zinc-400 uppercase tracking-wider font-mono">Action Items</h3>
            </div>

            <div className="space-y-4">
              
              {/* Action 1 */}
              <div className="p-4 bg-[#0e131f]/20 border border-zinc-900 rounded-lg flex flex-col sm:flex-row justify-between sm:items-center gap-4 hover:border-zinc-800 transition-colors">
                <div className="space-y-1">
                  <h4 className="text-xs font-bold text-zinc-200 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
                    Arjun Mehta document check
                  </h4>
                  <p className="text-[11px] text-zinc-400 leading-relaxed">
                    Verify candidate degree qualification on file in the onboarding vault.
                  </p>
                </div>
                <button
                  onClick={() => onChangeTab('vault')}
                  className="bg-zinc-900 hover:bg-zinc-800 text-zinc-300 border border-zinc-800/60 font-medium text-[10px] px-3 py-1.5 rounded font-mono hover:text-white transition-colors whitespace-nowrap shrink-0"
                  id="action-btn-verify-arjun"
                >
                  Verify Documents
                </button>
              </div>

              {/* Action 2 */}
              <div className="p-4 bg-[#0e131f]/20 border border-zinc-900 rounded-lg flex flex-col sm:flex-row justify-between sm:items-center gap-4 hover:border-zinc-800 transition-colors">
                <div className="space-y-1">
                  <h4 className="text-xs font-bold text-zinc-200 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
                    Sneha Nair scheduling
                  </h4>
                  <p className="text-[11px] text-zinc-400 leading-relaxed">
                    Align candidate into the architect evaluation round slot checklist.
                  </p>
                </div>
                <button
                  onClick={() => onChangeTab('interviews')}
                  className="bg-zinc-900 hover:bg-zinc-800 text-zinc-300 border border-zinc-800/60 font-medium text-[10px] px-3 py-1.5 rounded font-mono hover:text-white transition-colors whitespace-nowrap shrink-0"
                  id="action-btn-schedule-sneha"
                >
                  Schedule Slot
                </button>
              </div>

              {/* Action 3 */}
              <div className="p-4 bg-[#0e131f]/20 border border-zinc-900 rounded-lg flex flex-col sm:flex-row justify-between sm:items-center gap-4 hover:border-zinc-800 transition-colors">
                <div className="space-y-1">
                  <h4 className="text-xs font-bold text-zinc-200 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-purple-500"></span>
                    Review Rajesh Kannan parsed profile
                  </h4>
                  <p className="text-[11px] text-zinc-400 leading-relaxed">
                    Manual audit required for ingested resume index details mismatch.
                  </p>
                </div>
                <button
                  onClick={() => {
                    onSelectCandidate('cand-05');
                    onChangeTab('candidate-profile');
                  }}
                  className="bg-zinc-900 hover:bg-zinc-800 text-zinc-300 border border-zinc-800/60 font-medium text-[10px] px-3 py-1.5 rounded font-mono hover:text-white transition-colors whitespace-nowrap shrink-0"
                  id="action-btn-check-rajesh"
                >
                  Inspect Profile
                </button>
              </div>

            </div>

          </div>

        </div>

        {/* Right Column (1/3 width) - Mini-widgets */}
        <div className="space-y-8">
          
          {/* Recent Imports */}
          <div className="bg-[#0a0d14] border border-zinc-900 rounded-xl p-6" id="section-naukri-recents">
            <div className="flex items-center justify-between pb-4 border-b border-zinc-900 mb-6">
              <h3 className="text-xs font-bold text-zinc-400 uppercase tracking-wider font-mono">Recent CSV Imports</h3>
              <button 
                onClick={() => onChangeTab('import')}
                className="text-[11px] text-blue-400 hover:text-blue-300 transition-colors font-medium"
                id="overview-link-import"
              >
                Upload File
              </button>
            </div>

            <div className="space-y-3">
              {recentImports.map((job) => (
                <div key={job.id} className="p-3 bg-[#0e131f]/30 border border-zinc-900 rounded-lg hover:border-zinc-800 transition-colors">
                  <p className="text-[11px] font-mono text-zinc-200 truncate font-semibold" title={job.fileName}>
                    {job.fileName}
                  </p>
                  <div className="flex items-center justify-between text-[10px] text-zinc-500 font-mono mt-2">
                    <span>Parsed: {job.parsedCount}</span>
                    <span className="font-semibold text-emerald-500 uppercase tracking-wider text-[9px]">{job.status}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Department Allocation Progress */}
          <div className="bg-[#0a0d14] border border-zinc-900 rounded-xl p-6">
            <h3 className="text-xs font-bold text-zinc-400 uppercase tracking-wider font-mono pb-4 border-b border-zinc-900 mb-6">Dept Open Positions</h3>
            
            <div className="space-y-4">
              
              <div>
                <div className="flex justify-between items-center text-xs mb-1.5">
                  <span className="text-zinc-400 font-medium">Engineering</span>
                  <span className="text-zinc-200 font-mono font-semibold">14 roles</span>
                </div>
                <div className="h-1.5 w-full bg-zinc-900 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-500/80 rounded-full" style={{ width: '68%' }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center text-xs mb-1.5">
                  <span className="text-zinc-400 font-medium">Human Resources</span>
                  <span className="text-zinc-200 font-mono font-semibold">3 roles</span>
                </div>
                <div className="h-1.5 w-full bg-zinc-900 rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-500/80 rounded-full" style={{ width: '25%' }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center text-xs mb-1.5">
                  <span className="text-zinc-400 font-medium">Product</span>
                  <span className="text-zinc-200 font-mono font-semibold">5 roles</span>
                </div>
                <div className="h-1.5 w-full bg-zinc-900 rounded-full overflow-hidden">
                  <div className="h-full bg-pink-500/80 rounded-full" style={{ width: '48%' }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center text-xs mb-1.5">
                  <span className="text-zinc-400 font-medium">Cloud Ops</span>
                  <span className="text-zinc-200 font-mono font-semibold">8 roles</span>
                </div>
                <div className="h-1.5 w-full bg-zinc-900 rounded-full overflow-hidden">
                  <div className="h-full bg-purple-500/80 rounded-full" style={{ width: '58%' }} />
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
