import React, { useState } from 'react';
import { 
  FileCheck2, 
  ShieldCheck, 
  Download, 
  History, 
  AlertCircle, 
  CheckCircle2, 
  FileText, 
  Info,
  Clock,
  Sparkles,
  Lock
} from 'lucide-react';
import { Candidate } from '../types';

interface DocumentVaultProps {
  candidates: Candidate[];
  currentUser: { name: string; email: string; role: string } | null;
}

export default function DocumentVault({
  candidates,
  currentUser
}: DocumentVaultProps) {
  
  // Selected candidate to inspect documents for
  const [selectedCandId, setSelectedCandId] = useState(candidates[0]?.id || '');
  const [vaultNotes, setVaultNotes] = useState('All verification proofs matched criteria. Pan and Aadhaar indices are authentic.');
  const [notesList, setNotesList] = useState<string[]>([]);
  const [submittingNote, setSubmittingNote] = useState(false);

  // Initial mock documents checklist for selected candidate
  const [docStates, setDocStates] = useState([
    { id: 'doc-1', name: 'IIT Madras B.Tech CSE Degree.pdf', size: '2.4 MB', hash: 'SHA256: e83b1c...', status: 'Verified', date: '2026-06-11 11:30' },
    { id: 'doc-2', name: 'Infosys Prior Relieving & Experience Letter.pdf', size: '4.1 MB', hash: 'SHA256: 3a99cc...', status: 'Verified', date: '2026-06-11 11:32' },
    { id: 'doc-3', name: 'Last 3 Months Salary Slips bundle.pdf', size: '1.8 MB', hash: 'SHA256: 8cb901...', status: 'Pending Review', date: '2026-06-12 09:10' },
    { id: 'doc-4', name: 'PAN Card & Aadhaar Identity proof.pdf', size: '920 KB', hash: 'SHA256: b2c091...', status: 'Verified', date: '2026-06-11 11:15' }
  ]);

  const candidate = candidates.find(c => c.id === selectedCandId) || candidates[0];

  const handleVerifyFileDirectly = (id: string) => {
    setDocStates(docStates.map(d => d.id === id ? { ...d, status: 'Verified' } : d));
  };

  const handleAddVaultNoteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!vaultNotes.trim()) return;

    setSubmittingNote(true);
    setTimeout(() => {
      setNotesList([vaultNotes, ...notesList]);
      setVaultNotes('');
      setSubmittingNote(false);
    }, 500);
  };

  // Computations
  const totalDocs = docStates.length;
  const verifiedDocs = docStates.filter(d => d.status === 'Verified').length;
  const calcPercent = totalDocs > 0 ? Math.round((verifiedDocs / totalDocs) * 100) : 0;

  return (
    <div className="space-y-6 font-sans select-none">
      
      {/* Title */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-xl font-bold font-sans tracking-tight text-white flex items-center gap-2">
            <span>Employee Onboarding Document Vault</span>
            <span className="text-xs bg-emerald-900/30 text-emerald-400 border border-emerald-505 px-2.5 py-0.5 rounded-full font-mono uppercase font-normal">
              Secure AES-256
            </span>
          </h1>
          <p className="text-xs text-zinc-400 mt-1">
            Access, audit and sign confidential digital credentials, relics and qualifications for new Chennai employees.
          </p>
        </div>

        {/* Candidate Folder Selector */}
        <div className="flex items-center gap-1.5 bg-[#161b22] border border-zinc-800 px-3 py-2 rounded-lg text-xs font-mono">
          <span className="text-zinc-500 font-bold">FOLDER:</span>
          <select
            value={selectedCandId}
            onChange={(e) => setSelectedCandId(e.target.value)}
            className="bg-transparent text-white border-none focus:outline-none cursor-pointer font-sans text-xs font-bold"
            id="vault-cand-selector"
          >
            {candidates.map((c) => (
              <option key={c.id} value={c.id}>{c.name} ({c.status})</option>
            ))}
          </select>
        </div>
      </div>

      {/* Main Grid Splits */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left main: Files Checklist (2/3 width) */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Progress Board */}
          <div className="bg-[#0d1117] border border-zinc-800 p-5 rounded-xl flex items-center justify-between gap-6" id="vault-progress-board">
            <div className="space-y-2">
              <h3 className="text-xs font-bold text-white uppercase tracking-wider">Credential Verification Progress</h3>
              <p className="text-[11px] text-zinc-400 leading-normal max-w-md">
                Validating qualifying assets for <strong className="text-zinc-200">{candidate?.name || 'Candidate'}</strong>. All security proofs must match hash indicators.
              </p>
              <div className="flex items-center gap-2 text-[10px] text-zinc-500 font-mono">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Zero discrepancies matched across 4 files</span>
              </div>
            </div>

            <div className="text-right space-y-1.5">
              <p className="text-2xl font-bold font-mono text-emerald-400">{calcPercent}%</p>
              <p className="text-[10px] text-zinc-500 font-mono">({verifiedDocs} of {totalDocs} files verified)</p>
              <div className="w-24 h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                <div className="h-full bg-emerald-500" style={{ width: `${calcPercent}%` }}></div>
              </div>
            </div>
          </div>

          {/* Documents Checklist Card */}
          <div className="bg-[#0d1117] border border-zinc-805 p-5 rounded-xl">
            <div className="flex items-center justify-between pb-3 border-b border-zinc-800 mb-4">
              <div className="flex items-center gap-2">
                <FileCheck2 className="w-4 h-4 text-zinc-400" />
                <h3 className="text-xs font-semibold text-white uppercase tracking-wider">Asset Checksums & Hash Signatures</h3>
              </div>
              <span className="text-[10px] font-mono text-zinc-500 uppercase">Vault Node ID: #VCHENNAI_09</span>
            </div>

            <div className="space-y-4">
              {docStates.map((doc) => (
                <div key={doc.id} className="bg-zinc-950/40 border border-zinc-808 rounded-xl p-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                  <div className="flex gap-3.5 items-start">
                    <FileText className="w-8 h-8 text-zinc-500 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-xs font-bold text-white">{doc.name}</h4>
                      <p className="text-[10px] text-zinc-500 font-mono mt-1">Size: {doc.size} • Hash: <span className="text-zinc-400 font-bold lowercase">{doc.hash}</span></p>
                      <p className="text-[9px] font-mono text-zinc-600 mt-0.5">Uploaded epoch: {doc.date}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 w-full sm:w-auto justify-end border-t border-zinc-900/60 sm:border-t-0 pt-2 sm:pt-0">
                    <span className={`text-[10px] font-mono px-2 py-0.5 rounded font-bold uppercase ${
                      doc.status === 'Verified' 
                        ? 'bg-emerald-950/80 text-emerald-400 border border-emerald-900/40' 
                        : 'bg-amber-950/80 text-amber-400 border border-amber-900/40 animate-pulse'
                    }`}>
                      {doc.status}
                    </span>

                    {/* Quick actions direct link */}
                    {doc.status !== 'Verified' ? (
                      <button
                        onClick={() => handleVerifyFileDirectly(doc.id)}
                        className="bg-zinc-800 hover:bg-zinc-700 text-emerald-400 hover:text-emerald-300 font-semibold text-[10px] px-3 py-1.5 rounded border border-zinc-700/60 font-mono transition-colors cursor-pointer"
                        id={`btn-verify-doc-${doc.id}`}
                      >
                        VALIDATE SECURE
                      </button>
                    ) : (
                      <button
                        onClick={() => alert(`Simulating payload download for file: ${doc.name}`)}
                        className="p-1 px-2.5 bg-zinc-850 hover:bg-zinc-800 border border-zinc-800 text-zinc-400 hover:text-white rounded text-[10px] font-sans flex items-center gap-1.5 transition-colors cursor-pointer"
                        title="Download file"
                        id={`btn-download-doc-${doc.id}`}
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>Download</span>
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>

          </div>

        </div>

        {/* Right main: Vault Notes & Security Audit (1/3 width) */}
        <div className="space-y-6">
          
          {/* Security details panel */}
          <div className="bg-[#0d1117] border border-zinc-805 p-5 rounded-xl" id="vault-security-panel">
            <h3 className="text-xs font-semibold text-white uppercase tracking-wider pb-3 border-b border-zinc-805 mb-4 flex items-center gap-2">
              <Lock className="w-4 h-4 text-zinc-400" />
              <span>Vault Security Indices</span>
            </h3>

            <div className="space-y-3 font-mono text-[11px]">
              <div className="flex justify-between items-center py-1.5 border-b border-zinc-900">
                <span className="text-zinc-500">Security Encrypt Method:</span>
                <span className="text-zinc-100 font-bold">AES_256_GCM</span>
              </div>
              <div className="flex justify-between items-center py-1.5 border-b border-zinc-900">
                <span className="text-zinc-500">Node Compliance Factor:</span>
                <span className="text-emerald-400 font-bold">99.8% Perfect</span>
              </div>
              <div className="flex justify-between items-center py-1.5 border-b border-zinc-900">
                <span className="text-zinc-500">Active Sec Failures:</span>
                <span className="text-emerald-500 text-right">0 Violations</span>
              </div>
              <div className="flex justify-between items-center py-1.5">
                <span className="text-zinc-500">Storage Cluster Zone:</span>
                <span className="text-zinc-400 text-right">Asia-South1 (Mumbai)</span>
              </div>
            </div>
          </div>

          {/* Interactive Vault Notes */}
          <div className="bg-[#0d1117] border border-zinc-805 p-5 rounded-xl" id="vault-notes-section">
            <h3 className="text-xs font-semibold text-white uppercase tracking-wider pb-3 border-b border-zinc-805 mb-4 flex items-center gap-1.5">
              <FileCheck2 className="w-4 h-4 text-zinc-400" />
              <span>Recruiter Verification Notes</span>
            </h3>

            <form onSubmit={handleAddVaultNoteSubmit} className="space-y-3 mb-4">
              <textarea
                rows={2}
                value={vaultNotes}
                onChange={(e) => setVaultNotes(e.target.value)}
                placeholder="Write audit log comment or validation notes here..."
                required
                className="w-full bg-[#161b22] border border-zinc-800 focus:border-blue-505 text-xs text-white rounded-lg p-3 focus:outline-none placeholder-zinc-650"
                id="vault-notes-input"
              />
              <button
                type="submit"
                disabled={submittingNote}
                className="w-full bg-[#1e2330] hover:bg-[#252b3a] text-zinc-300 hover:text-white border border-zinc-700/80 font-semibold text-xs py-2 rounded-lg cursor-pointer transition-colors"
                id="btn-save-vault-note"
              >
                {submittingNote ? 'Filing comment...' : 'Save Vault Comment'}
              </button>
            </form>

            <div className="space-y-3 max-h-48 overflow-y-auto pr-1 text-xs" id="vault-notes-history-list">
              {notesList.map((nt, nidx) => (
                <div key={nidx} className="bg-zinc-950/40 p-3 rounded-lg border border-zinc-900">
                  <p className="text-zinc-300 leading-normal">{nt}</p>
                  <p className="text-[10px] font-mono text-zinc-500 mt-2 flex justify-between">
                    <span>By: {currentUser?.name.split(' ')[0] || 'Operator'}</span>
                    <span>Just Now</span>
                  </p>
                </div>
              ))}
              
              <div className="bg-zinc-950/40 p-3 rounded-lg border border-zinc-900">
                <p className="text-zinc-400 leading-normal">
                  Initial import mapping check succeeded. Candidate conforms to academic qualifications standards published by Anna University datasets.
                </p>
                <p className="text-[10px] font-mono text-zinc-500 mt-2 flex justify-between">
                  <span>By: Sowmya</span>
                  <span>June 11</span>
                </p>
              </div>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
