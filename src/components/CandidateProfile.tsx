import React, { useState } from 'react';
import { 
  ArrowLeft, 
  Mail, 
  Phone, 
  MapPin, 
  Building, 
  GraduationCap, 
  Star, 
  FileText, 
  CheckCircle2, 
  Clock, 
  UserCheck, 
  PenTool, 
  ShieldAlert,
  Send,
  Sparkles,
  Download
} from 'lucide-react';
import { Candidate, InterviewRound } from '../types';

interface CandidateProfileProps {
  candidate: Candidate | null;
  onBackToPipeline: () => void;
  onUpdateStatus: (id: string, status: Candidate['status']) => void;
  onAddTimelineEvent: (id: string, event: string, comment: string, user: string) => void;
  currentUser: { name: string; email: string; role: string } | null;
}

export default function CandidateProfile({
  candidate,
  onBackToPipeline,
  onUpdateStatus,
  onAddTimelineEvent,
  currentUser
}: CandidateProfileProps) {
  
  const [showOfferModal, setShowOfferModal] = useState(false);
  const [ctc, setCtc] = useState('2,400,000');
  const [joiningDate, setJoiningDate] = useState('2026-07-01');
  const [signatory, setSignatory] = useState(currentUser?.name || 'Sowmya Rajan');
  const [offerReleased, setOfferReleased] = useState(false);

  // Fallback if no candidate selected
  if (!candidate) {
    return (
      <div className="bg-[#0b0e14] border border-zinc-800 p-8 rounded-xl text-center space-y-4 font-sans">
        <ShieldAlert className="w-12 h-12 text-zinc-500 mx-auto" />
        <div>
          <h3 className="text-sm font-semibold text-white uppercase tracking-wider">No Dossier Target Active</h3>
          <p className="text-xs text-zinc-500 mt-1">Please select an active candidate record from the Pipeline board.</p>
        </div>
        <button 
          onClick={onBackToPipeline}
          className="bg-blue-600 hover:bg-blue-500 px-4 py-2 rounded-lg text-white text-xs font-semibold"
        >
          Return to Pipeline
        </button>
      </div>
    );
  }

  const handleDispatchOffer = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateStatus(candidate.id, 'Offered');
    onAddTimelineEvent(
      candidate.id, 
      "Offer Letter Dispatched", 
      `Released CTC Offer package of ₹${ctc} per annum. Joined targeting ${joiningDate}. Signatory auth: ${signatory}`,
      currentUser?.name || "Sowmya Rajan"
    );
    setOfferReleased(true);
    setTimeout(() => {
      setOfferReleased(false);
      setShowOfferModal(false);
    }, 2500);
  };

  return (
    <div className="space-y-6 font-sans select-none">
      
      {/* Return to pipeline toolbar */}
      <div className="flex items-center gap-3">
        <button 
          onClick={onBackToPipeline}
          className="flex items-center gap-1 text-xs text-zinc-400 hover:text-white bg-[#0d1117] hover:bg-zinc-800 border border-zinc-800 px-2.5 py-1.5 rounded-lg transition-colors cursor-pointer"
          id="btn-profile-return"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Active Board</span>
        </button>
        <span className="text-zinc-600">/</span>
        <span className="text-xs font-semibold text-zinc-400 uppercase tracking-widest">{candidate.name} Dossier</span>
      </div>

      {/* Main Profile Header Card */}
      <div className="bg-[#0d1117] border border-zinc-800 rounded-xl p-6 relative overflow-hidden" id="profile-header-card">
        {/* Subtle background highlight gradient */}
        <div className="absolute top-0 right-0 w-80 h-32 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="flex gap-5 items-center">
            {candidate.photoUrl ? (
              <img 
                src={candidate.photoUrl} 
                alt={candidate.name} 
                className="w-16 h-16 rounded-xl object-cover bg-zinc-800 border-2 border-zinc-700/80 shadow-md shrink-0" 
                referrerPolicy="no-referrer"
                id="profile-avatar-img"
              />
            ) : (
              <div className="w-16 h-16 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 text-white font-extrabold flex items-center justify-center text-xl uppercase shadow-md shrink-0">
                {candidate.name.charAt(0)}
              </div>
            )}
            
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2.5">
                <h1 className="text-xl font-bold tracking-tight text-white">{candidate.name}</h1>
                <span className={`text-[10px] font-mono px-2 py-0.5 rounded uppercase font-bold tracking-wider ${
                  candidate.status === 'Selected' ? 'bg-emerald-950 text-emerald-400 border border-emerald-900/60' :
                  candidate.status === 'Offered' ? 'bg-blue-950 text-blue-400 border border-blue-900/60' :
                  candidate.status === 'Interviewing' ? 'bg-purple-950 text-purple-400 border border-purple-900/60' :
                  'bg-zinc-800 text-zinc-300'
                }`} id="candidate-status-badge">
                  {candidate.status}
                </span>
              </div>
              
              <p className="text-xs font-semibold text-zinc-300">{candidate.role}</p>
              
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11px] text-zinc-500 font-mono">
                <span className="flex items-center gap-1"><Mail className="w-3.5 h-3.5" />{candidate.email}</span>
                <span className="flex items-center gap-1"><Phone className="w-3.5 h-3.5" />{candidate.phone}</span>
                <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" />{candidate.location}</span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 w-full md:w-auto pt-4 md:pt-0 border-t border-zinc-800/80 md:border-t-0 justify-end">
            {/* Direct action triggers */}
            {(candidate.status === 'Selected' || candidate.status === 'Interviewing') && (
              <button
                onClick={() => setShowOfferModal(true)}
                className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-semibold text-xs px-4 py-2.5 rounded-lg flex items-center gap-1.5 cursor-pointer hover:shadow-lg hover:shadow-blue-950/20 active:scale-95 transition-all"
                id="btn-release-offer-trigger"
              >
                <PenTool className="w-3.5 h-3.5" />
                <span>Send Chennai Offer Letter</span>
              </button>
            )}

            {candidate.status === 'Offered' && (
              <div className="bg-blue-950/40 border border-blue-900/30 text-blue-400 text-xs py-2 px-3.5 rounded-lg font-medium flex items-center gap-2">
                <Sparkles className="w-3.5 h-3.5 text-blue-400 animate-pulse" />
                <span>Salary Package Active (Pending Signatures)</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Profile Compartments split */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left main area (2/3 width) */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Executive Overview */}
          <div className="bg-[#0d1117] border border-zinc-800 rounded-xl p-5" id="profile-summary-section">
            <h3 className="text-xs font-semibold text-white uppercase tracking-wider pb-3 border-b border-zinc-800 mb-3.5">Dossier Executive Summary</h3>
            <p className="text-xs text-zinc-300 leading-relaxed font-sans">{candidate.summary}</p>

            {/* Inbound skill gauges indicators */}
            <div className="mt-5 pt-5 border-t border-zinc-800/60">
              <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest block mb-4">Competency Weight Ratios</span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {candidate.skills.slice(0, 4).map((skill, index) => {
                  const weights = [92, 88, 85, 78];
                  const wt = weights[index] || 75;
                  return (
                    <div key={skill} className="space-y-1.5">
                      <div className="flex justify-between items-center text-[10px] font-mono">
                        <span className="text-zinc-400 font-semibold">{skill}</span>
                        <span className="text-white">{wt}% confidence</span>
                      </div>
                      <div className="h-2 w-full bg-zinc-800 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-blue-500 rounded-full transition-all duration-500" 
                          style={{ width: `${wt}%` }} 
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Interview logs timeline */}
          <div className="bg-[#0d1117] border border-zinc-800 rounded-xl p-5" id="profile-interviews-section">
            <h3 className="text-xs font-semibold text-white uppercase tracking-wider pb-3 border-b border-zinc-800 mb-4 flex items-center gap-2">
              <UserCheck className="w-4 h-4 text-zinc-400" />
              <span>Full Panel Evaluation Logs</span>
            </h3>

            {candidate.interviewHistory.length === 0 ? (
              <div className="text-center py-6 text-zinc-500 text-xs font-sans">
                No historic technical panel rounds evaluated yet.
              </div>
            ) : (
              <div className="space-y-4">
                {candidate.interviewHistory.map((round, index) => (
                  <div key={index} className="bg-zinc-950/40 border border-zinc-805 p-4 rounded-xl space-y-2">
                    <div className="flex justify-between items-start gap-4">
                      <div>
                        <h4 className="text-xs font-bold text-white">{round.round}</h4>
                        <div className="flex items-center gap-x-2 gap-y-1 flex-wrap mt-1 text-[10px] font-mono text-zinc-500">
                          <span>Evaluator: <strong>{round.panel}</strong></span>
                          <span>•</span>
                          <span>Passed: <strong>{round.date}</strong></span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <div className="flex gap-0.5 items-center bg-zinc-900 border border-zinc-800 rounded px-1.5 py-0.5 text-[10px] font-mono text-amber-400">
                          <Star className="w-3 h-3 text-amber-400 fill-amber-400 shrink-0" />
                          <span>{round.rating} / 5</span>
                        </div>
                        <span className="text-[10px] bg-emerald-950/60 text-emerald-400 px-1.5 py-0.5 rounded font-mono uppercase font-bold border border-emerald-900/40">
                          {round.status}
                        </span>
                      </div>
                    </div>
                    
                    <p className="text-[11px] text-zinc-400 leading-normal italic pl-2.5 border-l border-zinc-800 mt-2">
                      "{round.feedback}"
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Scrollable file resume viewer */}
          {candidate.resumeText && (
            <div className="bg-[#0d1117] border border-zinc-800 rounded-xl p-5" id="profile-resume-section">
              <div className="flex items-center justify-between pb-3 border-b border-zinc-800 mb-4">
                <div className="flex items-center gap-2">
                  <FileText className="w-4 h-4 text-zinc-400" />
                  <h3 className="text-xs font-semibold text-white uppercase tracking-wider">Inbound Resume Raw Dump</h3>
                </div>
                <button
                  onClick={() => alert("Simulating PDF asset download for Chennai Hub records archive.")}
                  className="text-[10px] text-zinc-400 hover:text-white bg-zinc-800 px-2 py-1 rounded border border-zinc-700/60 font-mono flex items-center gap-1 transition-colors"
                  id="btn-download-resume"
                >
                  <Download className="w-3 h-3" />
                  <span>PDF Original</span>
                </button>
              </div>

              <div className="bg-[#080b0f] border border-zinc-900 rounded-lg p-4 max-h-72 overflow-y-auto text-zinc-500 font-mono text-[11px] leading-relaxed whitespace-pre-wrap">
                {candidate.resumeText}
              </div>
            </div>
          )}

        </div>

        {/* Right sidebar area (1/3 width) */}
        <div className="space-y-6">
          
          {/* Properties Card */}
          <div className="bg-[#0d1117] border border-zinc-800 rounded-xl p-5" id="profile-details-sidebar">
            <h3 className="text-xs font-semibold text-white uppercase tracking-wider pb-3 border-b border-zinc-800 mb-4">Dossier Meta Logs</h3>
            
            <div className="space-y-3 font-mono text-[11px]">
              <div className="flex justify-between items-center py-1.5 border-b border-zinc-900">
                <span className="text-zinc-500 flex items-center gap-1"><Clock className="w-3.5 h-3.5" />Experience:</span>
                <span className="text-white text-right">{candidate.experience} Years Active</span>
              </div>
              <div className="flex justify-between items-center py-1.5 border-b border-zinc-900">
                <span className="text-zinc-500 flex items-center gap-1"><Building className="w-3.5 h-3.5" />Current Employer:</span>
                <span className="text-white text-right truncate max-w-[180px]" title={candidate.currentCompany}>{candidate.currentCompany || 'Freelancing'}</span>
              </div>
              <div className="flex justify-between items-center py-1.5 border-b border-zinc-900">
                <span className="text-zinc-500 flex items-center gap-1"><GraduationCap className="w-3.5 h-3.5" />Education Degree:</span>
                <span className="text-white text-right font-sans text-[10px] leading-tight max-w-[170px]" title={candidate.education.degree}>
                  {candidate.education.degree} <span className="font-mono text-zinc-500">({candidate.education.year})</span>
                </span>
              </div>
              <div className="flex justify-between items-center py-1.5">
                <span className="text-zinc-500 flex items-center gap-1"><GraduationCap className="w-3.5 h-3.5" />University:</span>
                <span className="text-white text-right font-sans text-[10px] leading-tight max-w-[170px]" title={candidate.education.university}>{candidate.education.university}</span>
              </div>
            </div>
          </div>

          {/* Chronological Audit Logs */}
          <div className="bg-[#0d1117] border border-zinc-800 rounded-xl p-5" id="profile-history-sidebar">
            <h3 className="text-xs font-semibold text-white uppercase tracking-wider pb-3 border-b border-zinc-805 mb-4">Application Epoch Events</h3>
            
            <div className="relative pl-3.5 space-y-4 border-l border-zinc-800" id="profile-history-timeline">
              {candidate.timeline.map((event) => (
                <div key={event.id} className="relative">
                  {/* Bullet */}
                  <span className={`w-2 h-2 rounded-full absolute -left-[18.5px] top-1 border border-[#0d1117] ${
                    event.important ? 'bg-blue-500' : 'bg-zinc-700'
                  }`} />
                  
                  <div>
                    <div className="flex justify-between items-center text-[10px] font-mono text-zinc-500">
                      <span>{event.user.split(' ')[0]}</span>
                      <span>{event.date}</span>
                    </div>
                    <h4 className="text-xs font-semibold text-zinc-200 mt-0.5">{event.event}</h4>
                    {event.comments && (
                      <p className="text-[10px] text-zinc-500 leading-normal mt-1">{event.comments}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

      {/* Offer Release Letter Generation Modal */}
      {showOfferModal && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fade-in" id="offer-release-modal">
          <div className="bg-[#0d1117] border border-zinc-800 rounded-xl w-full max-w-lg p-6 shadow-2xl relative">
            <div className="flex items-center justify-between pb-4 border-b border-zinc-800">
              <h3 className="text-sm font-semibold text-white uppercase tracking-wider flex items-center gap-1.5">
                <PenTool className="w-4 h-4 text-blue-400" />
                <span>Publish Official Chennai Offer Payload</span>
              </h3>
              <button 
                onClick={() => setShowOfferModal(false)}
                className="text-zinc-500 hover:text-white text-sm cursor-pointer"
                id="btn-close-offer-modal"
              >
                ✕
              </button>
            </div>

            {!offerReleased ? (
              <form onSubmit={handleDispatchOffer} className="space-y-4 pt-4">
                <div>
                  <label className="block text-xs font-semibold text-zinc-400 uppercase mb-1">Target Annual Compensation (INR CTC / Annum)</label>
                  <div className="relative">
                    <span className="absolute left-3 top-2 text-zinc-500 font-bold text-xs">₹</span>
                    <input
                      type="text"
                      required
                      value={ctc}
                      onChange={(e) => setCtc(e.target.value)}
                      placeholder="2,400,000"
                      className="w-full bg-[#161b22] border border-zinc-800 focus:border-blue-500 text-xs text-white rounded-lg pl-7 pr-4 py-2 focus:outline-none"
                      id="form-offer-ctc"
                    />
                  </div>
                  <p className="text-[10px] text-zinc-500 mt-1">Provide total aggregate CTC packaging inclusive of PF, allowances and performance bonus.</p>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-zinc-400 uppercase mb-1">Target Onboarding/Joining Date</label>
                  <input
                    type="date"
                    required
                    value={joiningDate}
                    onChange={(e) => setJoiningDate(e.target.value)}
                    className="w-full bg-[#161b22] border border-zinc-800 focus:border-blue-500 text-xs text-white rounded-lg px-3 py-2 focus:outline-none"
                    id="form-offer-date"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-zinc-400 uppercase mb-1">Authorized HR Signatory Partner</label>
                  <input
                    type="text"
                    required
                    value={signatory}
                    onChange={(e) => setSignatory(e.target.value)}
                    placeholder="Sowmya Rajan"
                    className="w-full bg-[#161b22] border border-zinc-800 focus:border-blue-500 text-xs text-white rounded-lg px-3 py-2 focus:outline-none"
                    id="form-offer-signatory"
                  />
                </div>

                <div className="bg-blue-950/20 border border-blue-900/35 p-3 rounded-xl flex gap-2.5 text-xs text-zinc-400 leading-normal">
                  <CheckCircle2 className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
                  <span>
                    Submitting this form changes status to <strong className="text-zinc-200">Offered</strong> and automatically files a digitally signed PDF copy inside the onboarding vault records.
                  </span>
                </div>

                <div className="flex gap-2.5 justify-end pt-3 border-t border-zinc-800">
                  <button
                    type="button"
                    onClick={() => setShowOfferModal(false)}
                    className="bg-zinc-800 hover:bg-zinc-700 text-zinc-400 hover:text-white text-xs px-4 py-2.5 rounded-lg transition-colors cursor-pointer"
                    id="btn-cancel-offer"
                  >
                    Dismiss Package
                  </button>
                  <button
                    type="submit"
                    className="bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold px-5 py-2.5 rounded-lg hover:shadow-lg hover:shadow-blue-950/20 cursor-pointer active:scale-95 transition-all flex items-center gap-1.5"
                    id="btn-confirm-publish-offer"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Generate & Send</span>
                  </button>
                </div>
              </form>
            ) : (
              <div className="text-center py-8 space-y-4" id="offer-dispatched-box">
                <div className="w-14 h-14 bg-emerald-950/40 border border-emerald-900 rounded-full flex items-center justify-center mx-auto text-emerald-400 animate-pulse">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-white">Digital Offer Dispatched</h3>
                  <p className="text-xs text-zinc-400 mt-1">
                    Salary compensation package of ₹{ctc} for {candidate.name} was compiled, digitally stamped, and successfully dispatched to candidate's mailbox.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

    </div>
  );
}
