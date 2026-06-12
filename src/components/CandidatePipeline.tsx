import React, { useState } from 'react';
import { 
  Plus, 
  Search, 
  ArrowLeftRight, 
  ChevronRight, 
  ChevronLeft, 
  Filter, 
  CheckCircle, 
  FolderOpen, 
  UserPlus, 
  Trash2,
  Bookmark,
  FileSpreadsheet
} from 'lucide-react';
import { Candidate } from '../types';

interface CandidatePipelineProps {
  candidates: Candidate[];
  onUpdateCandidateStatus: (id: string, newStatus: Candidate['status']) => void;
  onAddCandidate: (candidate: Omit<Candidate, 'id' | 'timeline' | 'interviewHistory'>) => void;
  onSelectCandidate: (id: string) => void;
  onChangeTab: (tab: string) => void;
  onDeleteCandidate: (id: string) => void;
}

const statusColumns: { id: Candidate['status']; label: string; bg: string; text: string; border: string }[] = [
  { id: 'Applied', label: 'Applied', bg: 'bg-zinc-950/20', text: 'text-zinc-400', border: 'border-l-zinc-700' },
  { id: 'Shortlisted', label: 'Shortlisted', bg: 'bg-blue-950/25', text: 'text-blue-400', border: 'border-l-blue-600' },
  { id: 'Screening', label: 'Screening', bg: 'bg-amber-950/20', text: 'text-amber-400', border: 'border-l-amber-500' },
  { id: 'Interviewing', label: 'Interviewing', bg: 'bg-purple-950/25', text: 'text-purple-400', border: 'border-l-purple-500' },
  { id: 'Selected', label: 'Selected', bg: 'bg-emerald-950/25', text: 'text-emerald-400', border: 'border-l-emerald-500' }
];

export default function CandidatePipeline({
  candidates,
  onUpdateCandidateStatus,
  onAddCandidate,
  onSelectCandidate,
  onChangeTab,
  onDeleteCandidate
}: CandidatePipelineProps) {
  
  // States
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDomain, setSelectedDomain] = useState('All');
  const [showAddModal, setShowAddModal] = useState(false);
  
  // Form State
  const [newName, setNewName] = useState('');
  const [newEmail, setNewEmail] = useState('');
  const [newPhone, setNewPhone] = useState('');
  const [newRole, setNewRole] = useState('Fullstack Developer');
  const [newDept, setNewDept] = useState('Engineering');
  const [newDomain, setNewDomain] = useState('React, Next.js');
  const [newExp, setNewExp] = useState(3);
  const [newCurrent, setNewCurrent] = useState('');
  const [newLocation, setNewLocation] = useState('Chennai Hub - OMR');
  const [newStatus, setNewStatus] = useState<Candidate['status']>('Applied');
  const [newSummary, setNewSummary] = useState('');

  // Extract unique domains for dropdown filter
  const domains = ['All', ...new Set(candidates.map(c => c.department))];

  // Filtering
  const filteredCandidates = candidates.filter((c) => {
    const matchesSearch = c.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          c.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          c.domain.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDept = selectedDomain === 'All' || c.department === selectedDomain;
    return matchesSearch && matchesDept;
  });

  const getStatusOrder = (status: Candidate['status']): number => {
    const order: Candidate['status'][] = ['Applied', 'Shortlisted', 'Screening', 'Interviewing', 'Selected', 'Offered', 'Rejected'];
    return order.indexOf(status);
  };

  const handleShiftStatus = (id: string, currentStatus: Candidate['status'], direction: 'left' | 'right') => {
    const order: Candidate['status'][] = ['Applied', 'Shortlisted', 'Screening', 'Interviewing', 'Selected'];
    const currentIndex = order.indexOf(currentStatus);
    
    if (direction === 'left' && currentIndex > 0) {
      onUpdateCandidateStatus(id, order[currentIndex - 1]);
    } else if (direction === 'right' && currentIndex < order.length - 1) {
      onUpdateCandidateStatus(id, order[currentIndex + 1]);
    }
  };

  const handleExcelExport = () => {
    const selectedList = candidates.filter(c => c.status === 'Selected');
    if (selectedList.length === 0) {
      alert("No candidates exist in the 'Selected' status stage to export.");
      return;
    }

    // Prepare CSV Header and Rows
    const headers = [
      'Candidate ID', 
      'Name', 
      'Email', 
      'Phone', 
      'Designation / Role', 
      'Department', 
      'Technical Skills / Stack', 
      'Experience (Yrs)', 
      'Current Company', 
      'Location', 
      'Application Date', 
      'Rating'
    ];
    
    const csvRows = [
      headers.join(','),
      ...selectedList.map(c => [
        `"${(c.id || '').replace(/"/g, '""')}"`,
        `"${(c.name || '').replace(/"/g, '""')}"`,
        `"${(c.email || '').replace(/"/g, '""')}"`,
        `"${(c.phone || '').replace(/"/g, '""')}"`,
        `"${(c.role || '').replace(/"/g, '""')}"`,
        `"${(c.department || '').replace(/"/g, '""')}"`,
        `"${(c.domain || '').replace(/"/g, '""')}"`,
        c.experience,
        `"${(c.currentCompany || '').replace(/"/g, '""')}"`,
        `"${(c.location || '').replace(/"/g, '""')}"`,
        `"${(c.dateApplied || '').replace(/"/g, '""')}"`,
        c.rating || 0
      ].join(','))
    ];

    const csvString = csvRows.join('\r\n');
    const blob = new Blob([csvString], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `selected_candidates_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleSubmitCandidate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName || !newEmail || !newPhone) return;

    onAddCandidate({
      name: newName,
      email: newEmail,
      phone: newPhone,
      role: newRole,
      department: newDept,
      domain: newDomain,
      status: newStatus,
      experience: Number(newExp),
      currentCompany: newCurrent || 'Unavailable',
      location: newLocation,
      photoUrl: `https://images.unsplash.com/photo-${1500000000000 + Math.floor(Math.random()*1000000)}?w=150&auto=format&fit=crop&q=80`,
      summary: newSummary || `${newName} is research-oriented developer based in Chennai. Highly eligible for role.`,
      education: {
        degree: "B.Tech in Computer Science",
        university: "Chennai University",
        year: "2021"
      },
      skills: newDomain.split(',').map(s => s.trim()),
      dateApplied: new Date().toISOString().split('T')[0],
      rating: 4.0
    });

    // Reset fields
    setNewName('');
    setNewEmail('');
    setNewPhone('');
    setNewCurrent('');
    setNewSummary('');
    setShowAddModal(false);
  };

  return (
    <div className="space-y-6 font-sans select-none">
      
      {/* Header controls row */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-[#0d1117] border border-zinc-800 p-4 rounded-xl">
        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
          
          {/* Quick Search */}
          <div className="relative w-full sm:w-64">
            <Search className="w-3.5 h-3.5 text-zinc-500 absolute left-3 top-3" />
            <input
              type="text"
              placeholder="Search by name, role or stack..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-[#161b22] border border-zinc-800 focus:border-blue-500 text-xs text-white rounded-lg pl-9 pr-4 py-2 my-0.5 focus:outline-none transition-colors"
              id="pipeline-search-filter"
            />
          </div>

          {/* Department Filter */}
          <div className="flex items-center gap-1.5 bg-[#161b22] border border-zinc-800 px-3 py-2 rounded-lg text-xs font-mono">
            <Filter className="w-3.5 h-3.5 text-zinc-500" />
            <select
              value={selectedDomain}
              onChange={(e) => setSelectedDomain(e.target.value)}
              className="bg-transparent text-white border-none focus:outline-none cursor-pointer pr-2"
              id="pipeline-dept-filter"
            >
              {domains.map((d) => (
                <option key={d} value={d}>{d === 'All' ? 'All Departments' : d}</option>
              ))}
            </select>
          </div>

        </div>

        <div className="flex flex-col sm:flex-row gap-2 w-full md:w-auto">
          <button
            type="button"
            onClick={handleExcelExport}
            className="bg-emerald-700 hover:bg-emerald-600 border border-emerald-600/30 text-white text-xs font-semibold px-4 py-2.5 rounded-lg flex items-center gap-1.5 hover:shadow-lg hover:shadow-emerald-950/20 cursor-pointer active:scale-95 transition-all w-full sm:w-auto justify-center"
            id="btn-export-excel-selected"
            title="Download Excel Sheet of Selected Candidates"
          >
            <FileSpreadsheet className="w-3.5 h-3.5" />
            <span>Export Selected ({candidates.filter(c => c.status === 'Selected').length})</span>
          </button>

          <button
            type="button"
            onClick={() => setShowAddModal(true)}
            className="bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold px-4 py-2.5 rounded-lg flex items-center gap-1.5 hover:shadow-lg hover:shadow-blue-950/20 cursor-pointer active:scale-95 transition-all w-full sm:w-auto justify-center"
            id="btn-add-candidate-trigger"
          >
            <UserPlus className="w-3.5 h-3.5" />
            <span>Ingest New Candidate</span>
          </button>
        </div>
      </div>

      {/* Kanban Board columns wrapper */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4 overflow-x-auto pb-4" id="kanban-board-container">
        {statusColumns.map((col) => {
          const colCandidates = filteredCandidates.filter(c => c.status === col.id);
          
          return (
            <div 
              key={col.id} 
              className="bg-[#0b0e14] border border-zinc-800/80 rounded-xl flex flex-col h-[600px] shrink-0 lg:shrink min-w-[240px]"
              id={`kanban-col-${col.id}`}
            >
              {/* Column Header */}
              <div className="p-3 border-b border-zinc-800 flex justify-between items-center bg-[#0d1117]/80 rounded-t-xl">
                <div className="flex items-center gap-2">
                  <span className={`w-2.5 h-2.5 rounded-sm bg-current ${col.text}`}></span>
                  <h3 className="text-xs font-bold text-white uppercase tracking-wider">{col.label}</h3>
                </div>
                <span className="text-[10px] font-mono bg-zinc-800/60 text-zinc-400 rounded-full px-2 py-0.5 font-bold">
                  {colCandidates.length}
                </span>
              </div>

              {/* Column Card Body */}
              <div className="p-3 overflow-y-auto flex-1 space-y-3.5">
                {colCandidates.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-48 py-8 text-center text-zinc-600 space-y-2 border border-dashed border-zinc-800/80 rounded-lg">
                    <Bookmark className="w-6 h-6 stroke-1" />
                    <p className="text-[10px] uppercase font-mono tracking-widest leading-normal">Empty Cell</p>
                  </div>
                ) : (
                  colCandidates.map((candidate) => (
                    <div 
                      key={candidate.id}
                      className={`bg-[#0d1117] border border-zinc-800/70 hover:border-zinc-700 p-3.5 rounded-lg border-l-4 ${col.border} shadow-sm group hover:shadow-md transition-all space-y-3 relative`}
                      id={`kanban-card-${candidate.id}`}
                    >
                      {/* Delete index card */}
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          if (confirm(`Remove ${candidate.name} from pipeline?`)) {
                            onDeleteCandidate(candidate.id);
                          }
                        }}
                        className="opacity-0 group-hover:opacity-100 absolute top-2 right-2 p-1 text-zinc-500 hover:text-red-400 bg-[#161b22] hover:bg-zinc-800 rounded transition-all"
                        title="Delete candidate"
                        id={`btn-del-card-${candidate.id}`}
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>

                      <div className="space-y-1.5">
                        <h4 
                          onClick={() => {
                            onSelectCandidate(candidate.id);
                            onChangeTab('candidate-profile');
                          }}
                          className="text-xs font-bold text-white hover:text-blue-400 hover:underline cursor-pointer"
                        >
                          {candidate.name}
                        </h4>
                        <p className="text-[10px] text-zinc-400">{candidate.role}</p>
                        <p className="text-[9px] font-mono text-zinc-500">{candidate.currentCompany}</p>
                      </div>

                      {/* Technical domains */}
                      <div className="flex flex-wrap gap-1">
                        {candidate.domain.split(',').slice(0, 2).map((d, i) => (
                          <span key={i} className="text-[9px] bg-[#161b22] text-zinc-400 border border-zinc-800/50 rounded px-1.5 py-0.5">
                            {d.trim()}
                          </span>
                        ))}
                      </div>

                      {/* Card Footer: details and shift state arrows */}
                      <div className="pt-2 border-t border-zinc-800/70 flex items-center justify-between">
                        <span className="text-[9px] font-mono text-zinc-500 uppercase tracking-wider">{candidate.experience} yrs exp</span>
                        
                        <div className="flex items-center gap-1">
                          {/* Left Arrow */}
                          <button
                            onClick={() => handleShiftStatus(candidate.id, candidate.status, 'left')}
                            disabled={candidate.status === 'Applied'}
                            className="p-1 rounded bg-[#161b22] text-zinc-500 hover:text-white disabled:opacity-30 disabled:hover:text-zinc-500 transition-colors cursor-pointer"
                            title="Move back"
                            id={`shift-left-${candidate.id}`}
                          >
                            <ChevronLeft className="w-3 h-3" />
                          </button>
                          
                          {/* Right Arrow */}
                          <button
                            onClick={() => handleShiftStatus(candidate.id, candidate.status, 'right')}
                            disabled={candidate.status === 'Selected'}
                            className="p-1 rounded bg-[#161b22] text-zinc-500 hover:text-white disabled:opacity-30 disabled:hover:text-zinc-500 transition-colors cursor-pointer"
                            title="Move forward"
                            id={`shift-right-${candidate.id}`}
                          >
                            <ChevronRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Manual Ingestion Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-[#000000]/70 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fade-in" id="add-candidate-modal">
          <div className="bg-[#0d1117] border border-zinc-800/80 rounded-xl w-full max-w-xl max-h-[90vh] overflow-y-auto p-6 shadow-2xl relative">
            <div className="flex items-center justify-between pb-4 border-b border-zinc-800">
              <h3 className="text-sm font-semibold text-white uppercase tracking-wider">Ingest Candidate into Pipeline</h3>
              <button 
                onClick={() => setShowAddModal(false)}
                className="text-zinc-500 hover:text-white text-sm"
                id="btn-close-candidate-modal"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSubmitCandidate} className="space-y-4 pt-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-zinc-400 uppercase mb-1">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    placeholder="Vijay Raghavan"
                    className="w-full bg-[#161b22] border border-zinc-800 focus:border-blue-500 text-xs text-white rounded-lg px-3 py-2 focus:outline-none"
                    id="form-cand-name"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-zinc-400 uppercase mb-1">Email ID *</label>
                  <input
                    type="email"
                    required
                    value={newEmail}
                    onChange={(e) => setNewEmail(e.target.value)}
                    placeholder="vijay.r@example.com"
                    className="w-full bg-[#161b22] border border-zinc-800 focus:border-blue-500 text-xs text-white rounded-lg px-3 py-2 focus:outline-none"
                    id="form-cand-email"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-zinc-400 uppercase mb-1">Phone Number *</label>
                  <input
                    type="text"
                    required
                    value={newPhone}
                    onChange={(e) => setNewPhone(e.target.value)}
                    placeholder="+91 98401 22334"
                    className="w-full bg-[#161b22] border border-zinc-800 focus:border-blue-500 text-xs text-white rounded-lg px-3 py-2 focus:outline-none"
                    id="form-cand-phone"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-zinc-400 uppercase mb-1">Role Architecture Title</label>
                  <input
                    type="text"
                    value={newRole}
                    onChange={(e) => setNewRole(e.target.value)}
                    placeholder="Staff Spring Boot Specialist"
                    className="w-full bg-[#161b22] border border-zinc-800 focus:border-blue-500 text-xs text-white rounded-lg px-3 py-2 focus:outline-none"
                    id="form-cand-role"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-zinc-400 uppercase mb-1">Functional Department</label>
                  <select
                    value={newDept}
                    onChange={(e) => setNewDept(e.target.value)}
                    className="w-full bg-[#161b22] border border-zinc-800 text-xs text-white rounded-lg px-3 py-2 focus:outline-none"
                    id="form-cand-dept"
                  >
                    <option value="Engineering">Engineering</option>
                    <option value="Cloud Operations">Cloud Operations</option>
                    <option value="Product Management">Product Management</option>
                    <option value="Human Resources">Human Resources</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-zinc-400 uppercase mb-1">Skill Domains (commas)</label>
                  <input
                    type="text"
                    value={newDomain}
                    onChange={(e) => setNewDomain(e.target.value)}
                    placeholder="Java, React, Kafka, Redis"
                    className="w-full bg-[#161b22] border border-zinc-800 focus:border-blue-500 text-xs text-white rounded-lg px-3 py-2 focus:outline-none"
                    id="form-cand-domain"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-zinc-400 uppercase mb-1">Professional Experience (Yrs)</label>
                  <input
                    type="number"
                    value={newExp}
                    onChange={(e) => setNewExp(Number(e.target.value))}
                    className="w-full bg-[#161b22] border border-zinc-800 focus:border-blue-500 text-xs text-white rounded-lg px-3 py-2 focus:outline-none"
                    id="form-cand-exp"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-zinc-400 uppercase mb-1">Current Corporate Entity</label>
                  <input
                    type="text"
                    value={newCurrent}
                    onChange={(e) => setNewCurrent(e.target.value)}
                    placeholder="Tata Consultancy Services"
                    className="w-full bg-[#161b22] border border-zinc-800 focus:border-blue-500 text-xs text-white rounded-lg px-3 py-2 focus:outline-none"
                    id="form-cand-company"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-zinc-400 uppercase mb-1">Geographic Segment</label>
                  <select
                    value={newLocation}
                    onChange={(e) => setNewLocation(e.target.value)}
                    className="w-full bg-[#161b22] border border-zinc-800 text-xs text-white rounded-lg px-3 py-2 focus:outline-none"
                    id="form-cand-location"
                  >
                    <option value="Chennai Hub - OMR">Chennai Hub - OMR</option>
                    <option value="Bangalore Hub">Bangalore Hub</option>
                    <option value="Singapore Office">Singapore Office</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-400 uppercase mb-1">Starting Allocation Column</label>
                <select
                  value={newStatus}
                  onChange={(e) => setNewStatus(e.target.value as Candidate['status'])}
                  className="w-full bg-[#161b22] border border-zinc-800 text-xs text-white rounded-lg px-3 py-2 focus:outline-none"
                  id="form-cand-status"
                >
                  <option value="Applied">Applied</option>
                  <option value="Shortlisted">Shortlisted</option>
                  <option value="Screening">Screening</option>
                  <option value="Interviewing">Interviewing</option>
                  <option value="Selected">Selected</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-400 uppercase mb-1">Dossier Executive Summary</label>
                <textarea
                  rows={3}
                  value={newSummary}
                  onChange={(e) => setNewSummary(e.target.value)}
                  placeholder="Key background notes and technical alignment details..."
                  className="w-full bg-[#161b22] border border-zinc-800 focus:border-blue-500 text-xs text-white rounded-lg px-3 py-2 focus:outline-none"
                  id="form-cand-summary"
                />
              </div>

              <div className="flex gap-2.5 justify-end pt-3 border-t border-zinc-805">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="bg-zinc-800 hover:bg-zinc-700 text-zinc-400 hover:text-white text-xs px-4 py-2.5 rounded-lg transition-colors"
                  id="btn-cancel-candidate"
                >
                  Dismiss Formulation
                </button>
                <button
                  type="submit"
                  className="bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold px-5 py-2.5 rounded-lg hover:shadow-lg hover:shadow-blue-950/25 active:scale-95 transition-all text-center cursor-pointer"
                  id="btn-confirm-add-candidate"
                >
                  Write to Central Ledger
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
