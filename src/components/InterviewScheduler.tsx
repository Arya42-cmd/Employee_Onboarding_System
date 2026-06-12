import React, { useState } from 'react';
import { 
  Calendar, 
  Clock, 
  UserSquare2, 
  Plus, 
  Sparkles, 
  TrendingUp, 
  Info, 
  CheckCircle, 
  AlertTriangle,
  UserPlus
} from 'lucide-react';
import { Interview, Candidate, Employee } from '../types';

interface InterviewSchedulerProps {
  interviews: Interview[];
  candidates: Candidate[];
  employees: Employee[];
  onAddInterview: (interview: Omit<Interview, 'id'>) => void;
  onCancelInterview: (id: string) => void;
}

export default function InterviewScheduler({
  interviews,
  candidates,
  employees,
  onAddInterview,
  onCancelInterview
}: InterviewSchedulerProps) {
  
  // State
  const [selectedCandidateId, setSelectedCandidateId] = useState('');
  const [roundName, setRoundName] = useState('Round 1: Screening & Core Tech');
  const [selectedDate, setSelectedDate] = useState('2026-06-12');
  const [selectedTime, setSelectedTime] = useState('14:30');
  const [selectedDuration, setSelectedDuration] = useState(60);
  const [selectedPanels, setSelectedPanels] = useState<string[]>([]);
  const [panelConflictError, setPanelConflictError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // Extract engineering employees for panel selects
  const pList = employees.filter(e => e.department === 'Engineering');

  const handlePanelCheckToggle = (pName: string) => {
    if (selectedPanels.includes(pName)) {
      setSelectedPanels(selectedPanels.filter(p => p !== pName));
    } else {
      setSelectedPanels([...selectedPanels, pName]);
    }
  };

  const handleScheduleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedCandidateId || selectedPanels.length === 0) {
      setPanelConflictError('Please select candidate and at least one evaluator.');
      return;
    }

    const candidate = candidates.find(c => c.id === selectedCandidateId);
    if (!candidate) return;

    // Simulate slot overlap conflict check for premium feel
    const isConflict = interviews.some(i => 
      i.date === selectedDate && 
      i.time === selectedTime && 
      i.panels.some(p => selectedPanels.includes(p))
    );

    if (isConflict) {
      setPanelConflictError('Evaluator overlap warning! Selected panelist already booked in that exact Chennai room epoch.');
      return;
    }

    onAddInterview({
      candidateId: selectedCandidateId,
      candidateName: candidate.name,
      role: candidate.role,
      roundName: roundName,
      date: selectedDate,
      time: selectedTime,
      duration: selectedDuration,
      panels: selectedPanels,
      status: 'scheduled'
    });

    setSuccessMsg('Active slot booked in database. Invites launched.');
    setPanelConflictError('');
    setSelectedPanels([]);
    
    setTimeout(() => {
      setSuccessMsg('');
    }, 2000);
  };

  return (
    <div className="space-y-6 font-sans select-none">
      
      {/* Title */}
      <div>
        <h1 className="text-xl font-bold font-sans tracking-tight text-white flex items-center gap-2">
          <span>Schedule & Manage Interviews</span>
          <span className="text-xs bg-indigo-900/30 text-indigo-400 border border-indigo-505 px-2.5 py-0.5 rounded-full font-mono uppercase font-normal">
            Integrated Room Sync
          </span>
        </h1>
        <p className="text-xs text-zinc-400 mt-1">
          Lock technical evaluator slots, resolve calendar collisions, and access matching recommendations.
        </p>
      </div>

      {/* Main Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column: Form & Analytics (2/3 width) */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Scheduling form */}
          <div className="bg-[#0d1117] border border-zinc-800 p-5 rounded-xl">
            <h3 className="text-xs font-semibold text-white uppercase tracking-wider pb-3 border-b border-zinc-800 mb-4 flex items-center gap-2">
              <UserPlus className="w-4 h-4 text-zinc-400" />
              <span>Book New Evaluation Round</span>
            </h3>

            <form onSubmit={handleScheduleSubmit} className="space-y-4">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Select Candidate */}
                <div>
                  <label className="block text-xs font-semibold text-zinc-400 uppercase mb-1.5">Select Pipeline Candidate *</label>
                  <select
                    value={selectedCandidateId}
                    onChange={(e) => setSelectedCandidateId(e.target.value)}
                    required
                    className="w-full bg-[#161b22] border border-zinc-800 text-xs text-white rounded-lg px-3 py-2.5 focus:outline-none focus:border-blue-500"
                    id="schedule-candidate-select"
                  >
                    <option value="">-- Choose active applicant --</option>
                    {candidates.map((c) => (
                      <option key={c.id} value={c.id}>{c.name} ({c.role})</option>
                    ))}
                  </select>
                </div>

                {/* Round Type */}
                <div>
                  <label className="block text-xs font-semibold text-zinc-400 uppercase mb-1.5">Evaluation Round Type *</label>
                  <select
                    value={roundName}
                    onChange={(e) => setRoundName(e.target.value)}
                    className="w-full bg-[#161b22] border border-zinc-800 text-xs text-white rounded-lg px-3 py-2.5 focus:outline-none"
                    id="schedule-round-select"
                  >
                    <option value="Round 1: Screening & Core Tech">Round 1: Screening & Core Tech</option>
                    <option value="Round 2: Systems Design & Scaling">Round 2: Systems Design & Scaling</option>
                    <option value="Round 3: Leadership & Cultural HM Fit">Round 3: Leadership & Cultural HM Fit</option>
                    <option value="HR Inbound Compensation Review">HR Inbound Compensation Review</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {/* Date */}
                <div>
                  <label className="block text-xs font-semibold text-zinc-400 uppercase mb-1.5">Target Date</label>
                  <input
                    type="date"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    className="w-full bg-[#161b22] border border-zinc-800 text-xs text-white rounded-lg px-3 py-2 focus:outline-none"
                    id="schedule-date"
                  />
                </div>

                {/* Time */}
                <div>
                  <label className="block text-xs font-semibold text-zinc-400 uppercase mb-1.5">Target Hour</label>
                  <input
                    type="time"
                    value={selectedTime}
                    onChange={(e) => setSelectedTime(e.target.value)}
                    className="w-full bg-[#161b22] border border-zinc-800 text-xs text-white rounded-lg px-3 py-2 focus:outline-none"
                    id="schedule-time"
                  />
                </div>

                {/* Duration */}
                <div>
                  <label className="block text-xs font-semibold text-zinc-400 uppercase mb-1.5">Duration (mins)</label>
                  <select
                    value={selectedDuration}
                    onChange={(e) => setSelectedDuration(Number(e.target.value))}
                    className="w-full bg-[#161b22] border border-zinc-800 text-xs text-white rounded-lg px-3 py-2 focus:outline-none"
                    id="schedule-duration"
                  >
                    <option value={30}>30 mins</option>
                    <option value={45}>45 mins</option>
                    <option value={60}>60 mins (Standard)</option>
                    <option value={90}>90 mins (Long Architect)</option>
                  </select>
                </div>
              </div>

              {/* Panel Evaluator Checklist */}
              <div>
                <label className="block text-xs font-semibold text-zinc-400 uppercase mb-2">Select Panel Evaluators (At least 1) *</label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 bg-[#080b0f] border border-zinc-900 rounded-lg p-3.5" id="panelist-check-grid">
                  {pList.map((emp) => (
                    <label 
                      key={emp.id} 
                      className={`flex items-center gap-2.5 p-2 rounded-md hover:bg-zinc-800 transition-colors cursor-pointer select-none border border-zinc-900 ${
                        selectedPanels.includes(emp.name) ? 'bg-blue-950/20 border-blue-900/30' : ''
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={selectedPanels.includes(emp.name)}
                        onChange={() => handlePanelCheckToggle(emp.name)}
                      />
                      <div>
                        <p className="text-xs text-zinc-200 font-semibold">{emp.name}</p>
                        <p className="text-[9px] font-mono text-zinc-500 uppercase">{emp.role.split(' ')[0]} Engineering</p>
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              {panelConflictError && (
                <div className="bg-red-950/20 border border-red-900/40 p-3 rounded-lg text-xs text-red-400 flex gap-2 items-center" id="schedule-error-conflict">
                  <AlertTriangle className="w-4 h-4 text-red-500 shrink-0" />
                  <span>{panelConflictError}</span>
                </div>
              )}

              {successMsg && (
                <div className="bg-emerald-950/20 border border-emerald-900/40 p-3 rounded-lg text-xs text-emerald-400 flex gap-2 items-center text-left" id="schedule-success-toast">
                  <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>{successMsg}</span>
                </div>
              )}

              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-500 px-4 py-2.5 text-xs text-white font-semibold rounded-lg flex items-center justify-center gap-1 hover:shadow-lg hover:shadow-blue-950/20 active:scale-95 transition-all text-center cursor-pointer"
                id="btn-confirm-schedule"
              >
                <span>Write Calendar Reservation</span>
              </button>

            </form>
          </div>

          {/* List of Scheduled / Active rounds */}
          <div className="bg-[#0d1117] border border-zinc-805 p-5 rounded-xl">
            <h3 className="text-xs font-semibold text-white uppercase tracking-wider pb-3 border-b border-zinc-800 mb-4 flex items-center gap-2">
              <Calendar className="w-4 h-4 text-zinc-400" />
              <span>Registered Active Rounds</span>
            </h3>

            {interviews.length === 0 ? (
              <div className="text-center py-6 text-zinc-500 text-xs">No interviews logged in sandbox active.</div>
            ) : (
              <div className="space-y-3">
                {interviews.map((item) => (
                  <div key={item.id} className="bg-zinc-950/30 border border-zinc-805 p-4 rounded-xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 hover:border-zinc-700/60 transition-colors">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="w-1.5 h-1.5 bg-indigo-500 rounded-sm"></span>
                        <h4 className="text-xs font-bold text-white mb-0.5">{item.candidateName}</h4>
                        <span className="text-[9px] bg-zinc-800 text-zinc-400 font-mono px-1.5 rounded uppercase font-semibold">
                          {item.role}
                        </span>
                      </div>
                      <p className="text-[11px] text-zinc-400">{item.roundName}</p>
                      <p className="text-[10px] font-mono text-zinc-500">Evaluators: {item.panels.join(', ')}</p>
                    </div>

                    <div className="flex items-center gap-3 w-full sm:w-auto justify-end border-t border-zinc-900/60 sm:border-t-0 pt-2 sm:pt-0">
                      <div className="text-right text-xs font-mono font-sans">
                        <p className="text-white flex items-center gap-1 justify-end"><Clock className="w-3.5 h-3.5 text-zinc-500" />{item.time}</p>
                        <p className="text-[10px] text-zinc-500 font-mono">{item.date}</p>
                      </div>
                      <button
                        onClick={() => {
                          if (confirm('Cancel this scheduled interview slot?')) {
                            onCancelInterview(item.id);
                          }
                        }}
                        className="text-[10px] text-red-400 hover:text-white bg-red-950/20 border border-red-950/30 hover:bg-red-650 px-2.5 py-1.5 rounded transition-colors"
                        id={`btn-cancel-interview-${item.id}`}
                      >
                        CANCEL
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>

        {/* Right Column: AI Insights & Load Balancing (1/3 width) */}
        <div className="space-y-6">
          
          {/* AI Talent Matchmaker Insights */}
          <div className="bg-[#0d1117] border border-zinc-800 p-5 rounded-xl relative overflow-hidden" id="scheduler-ai-insights">
            {/* Ambient shimmer */}
            <div className="absolute top-0 right-0 w-24 h-24 bg-violet-600/10 rounded-full blur-2xl" />

            <div className="flex items-center justify-between pb-3 border-b border-zinc-850 mb-3.5">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-violet-400 animate-pulse" />
                <h3 className="text-xs font-semibold text-white uppercase tracking-wider">AI Panel matchmaker</h3>
              </div>
              <span className="text-[9px] font-mono bg-violet-950 text-violet-400 border border-violet-900/60 rounded px-1.5 py-0.5">
                Enabled
              </span>
            </div>

            <div className="space-y-3 text-xs leading-normal">
              <p className="text-zinc-400">
                The matchmaker resolves selection efficiency by aligning panel competencies with applicant stacks.
              </p>
              
              <div className="bg-[#12161f] border border-zinc-800/80 rounded-lg p-3.5 space-y-2">
                <p className="font-bold text-white flex items-center gap-1.5">
                  <span className="w-1 h-3 bg-violet-600 rounded"></span>
                  <span>React Frontend Fit Recommendation</span>
                </p>
                <p className="text-[11px] text-zinc-400 leading-normal">
                  For <strong className="text-zinc-200">Sneha Nair</strong> (React / Next), system maps <strong className="text-zinc-200">Vignesh Krishnan</strong> as optimal panelist based on matching UI architecture components in standard ledger index profiles.
                </p>
              </div>

              <div className="bg-[#12161f] border border-zinc-800/80 rounded-lg p-3.5 space-y-2">
                <p className="font-bold text-white flex items-center gap-1.5">
                  <span className="w-1 h-3 bg-violet-600 rounded"></span>
                  <span>Java / Kafka Fit recommendation</span>
                </p>
                <p className="text-[11px] text-zinc-400 leading-normal">
                  For <strong className="text-zinc-200">Arjun Mehta</strong>, system mapped <strong className="text-zinc-200">Suresh Prasad</strong> (Microservices Architect) based on eventual consistency system design matches.
                </p>
              </div>
            </div>
          </div>

          {/* Panel Load balancing */}
          <div className="bg-[#0d1117] border border-zinc-805 p-5 rounded-xl">
            <h3 className="text-xs font-semibold text-white uppercase tracking-wider pb-3 border-b border-zinc-805 mb-4">Evaluator Load Weights</h3>
            
            <div className="space-y-4">
              
              <div>
                <div className="flex justify-between items-center text-xs mb-1.5 font-sans">
                  <span className="text-zinc-300 font-semibold text-[11px]">Suresh Prasad</span>
                  <span className="font-mono text-zinc-500">85% epoch capacity booked</span>
                </div>
                <div className="h-2 w-full bg-zinc-800 rounded-full overflow-hidden">
                  <div className="h-full bg-red-500 rounded-full" style={{ width: '85%' }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center text-xs mb-1.5 font-sans">
                  <span className="text-zinc-300 font-semibold text-[11px]">Vignesh Krishnan</span>
                  <span className="font-mono text-zinc-500">40% capacity booked</span>
                </div>
                <div className="h-2 w-full bg-zinc-800 rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-500 rounded-full" style={{ width: '40%' }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center text-xs mb-1.5 font-sans">
                  <span className="text-zinc-300 font-semibold text-[11px]">Anand Kuppuswamy</span>
                  <span className="font-mono text-zinc-500">25% capacity booked</span>
                </div>
                <div className="h-2 w-full bg-zinc-800 rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-500 rounded-full" style={{ width: '25%' }} />
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
