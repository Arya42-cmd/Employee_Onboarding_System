import React, { useState } from 'react';
import { 
  initialCandidates, 
  initialEmployees, 
  initialInterviews, 
  initialImportJobs, 
  initialAuditLogs, 
  initialNotifications 
} from './data/mockData';
import { Candidate, Employee, Interview, ImportJob, AuditLog, Notification } from './types';

// Auth Screen Component
import AuthScreens from './components/AuthScreens';

// Surrounding layout framework
import Sidebar from './components/Sidebar';
import Topbar from './components/Topbar';

// Dynamic sub-screens
import Overview from './components/Overview';
import CandidatePipeline from './components/CandidatePipeline';
import CandidateProfile from './components/CandidateProfile';
import NaukriImport from './components/NaukriImport';
import InterviewScheduler from './components/InterviewScheduler';
import DocumentVault from './components/DocumentVault';
import AdminConsole from './components/AdminConsole';

export default function App() {
  
  // App States
  const [currentUser, setCurrentUser] = useState<{ name: string; email: string; role: string } | null>(null);
  const [currentTab, setCurrentTab] = useState<string>('overview');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [selectedHub, setSelectedHub] = useState('Chennai Hub - OMR');
  
  // Database States mimicking a cloud node local sync
  const [candidates, setCandidates] = useState<Candidate[]>(initialCandidates);
  const [employees, setEmployees] = useState<Employee[]>(initialEmployees);
  const [interviews, setInterviews] = useState<Interview[]>(initialInterviews);
  const [importJobs, setImportJobs] = useState<ImportJob[]>(initialImportJobs);
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>(initialAuditLogs);
  const [notifications, setNotifications] = useState<Notification[]>(initialNotifications);
  
  const [selectedCandidateId, setSelectedCandidateId] = useState<string | null>("cand-01"); // Default Arjun Mehta for flawless detail test

  // Helpers to adjust data models
  const addAuditLog = (event: string, category: string, status: AuditLog['status'] = 'Success') => {
    const newLog: AuditLog = {
      id: `log-${Date.now()}`,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
      event,
      user: currentUser?.email || 'system@aiinfotech.com',
      status,
      category,
      ipAddress: '182.74.88.192 (Airtel Enterprise Chennai)'
    };
    setAuditLogs(prev => [newLog, ...prev]);
  };

  const spawnNotification = (message: string, type: Notification['type'] = 'info') => {
    const newNot: Notification = {
      id: `not-${Date.now()}`,
      timestamp: 'Just Now',
      message,
      type,
      unread: true
    };
    setNotifications(prev => [newNot, ...prev]);
  };

  // Login Success Callbacks
  const handleLoginSuccess = (user: { name: string; email: string; role: string }) => {
    setCurrentUser(user);
    const welcomeMsg = `User ${user.name} authenticated. IP registered inside Chennai secure firewall range.`;
    
    // Write telemetry on login
    const newLog: AuditLog = {
      id: `log-${Date.now()}`,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
      event: welcomeMsg,
      user: user.email,
      status: 'Success',
      category: 'Auth Device',
      ipAddress: '182.74.88.192'
    };
    setAuditLogs(prev => [newLog, ...prev]);
    setCurrentTab('overview');
  };

  const handleLogout = () => {
    addAuditLog(`User ${currentUser?.name} terminated current active portal session.`, 'Auth Device', 'Success');
    setCurrentUser(null);
  };

  // State Updates Direct Mutations
  const updateCandidateStatus = (candidateId: string, newStatus: Candidate['status']) => {
    setCandidates(prev => prev.map(c => {
      if (c.id === candidateId) {
        // Log changes
        addAuditLog(`Candidate ${c.name} recruitment state updated to: ${newStatus}`, 'Recruiting', 'Success');
        spawnNotification(`Candidate ${c.name} migrated to ${newStatus} state.`, 'info');
        
        // Add step timeline
        const newTimelineEvent = {
          id: `tl-${Date.now()}`,
          event: `Status set to ${newStatus}`,
          date: new Date().toISOString().split('T')[0],
          user: currentUser?.name || 'Sowmya Rajan',
          comments: `Transitioned recruitment folder status inside the core active pipeline panel.`,
          important: true
        };

        return {
          ...c,
          status: newStatus,
          timeline: [newTimelineEvent, ...c.timeline]
        };
      }
      return c;
    }));
  };

  const addCandidateTimelineEvent = (id: string, event: string, comment: string, user: string) => {
    setCandidates(prev => prev.map(c => {
      if (c.id === id) {
        const newTimelineEvent = {
          id: `tl-${Date.now()}`,
          event,
          date: new Date().toISOString().split('T')[0],
          user,
          comments: comment,
          important: true
        };
        return {
          ...c,
          timeline: [newTimelineEvent, ...c.timeline]
        };
      }
      return c;
    }));
  };

  const handleAddCandidate = (newCand: Omit<Candidate, 'id' | 'timeline' | 'interviewHistory'>) => {
    const cId = `cand-${Date.now()}`;
    const brandNew: Candidate = {
      ...newCand,
      id: cId,
      timeline: [
        {
          id: `tl-${Date.now()}`,
          event: "Manual Ingestion Form Filed",
          date: new Date().toISOString().split('T')[0],
          user: currentUser?.name || "System Operator",
          comments: "Recruiter typed candidate folder manually inside Active Pipeline screen."
        }
      ],
      interviewHistory: []
    };

    setCandidates(prev => [brandNew, ...prev]);
    addAuditLog(`Ingested candidate profile: ${brandNew.name} (${brandNew.role})`, 'Recruiting', 'Success');
    spawnNotification(`Profile successfully created for ${brandNew.name}.`, 'success');
  };

  const handleAddBulkCandidates = (list: Omit<Candidate, 'id' | 'timeline' | 'interviewHistory'>[]) => {
    const mapped: Candidate[] = list.map((item, idx) => ({
      ...item,
      id: `cand-${Date.now()}-${idx}`,
      timeline: [
        {
          id: `tl-${Date.now()}-${idx}`,
          event: "Automated Naukri.com CSV Parse Ingested",
          date: new Date().toISOString().split('T')[0],
          user: currentUser?.name || 'System Operator',
          comments: "Resdex spreadsheet row successfully parsed and matched indices values."
        }
      ],
      interviewHistory: []
    }));

    setCandidates(prev => [...mapped, ...prev]);
    addAuditLog(`Bulk-imported ${mapped.length} candidates from CSV file in active system logs.`, 'Data Ingest', 'Success');
    spawnNotification(`Successfully loaded ${mapped.length} candidates folder to Applied column.`, 'success');
  };

  const handleDeleteCandidate = (id: string) => {
    const candidate = candidates.find(c => c.id === id);
    if (!candidate) return;

    setCandidates(prev => prev.filter(c => c.id !== id));
    addAuditLog(`De-authorized and deleted candidate file for ${candidate.name}`, 'Security Delete', 'Warning');
    spawnNotification(`Candidate file deleted: ${candidate.name}`, 'warning');
  };

  const handleAddInterview = (int: Omit<Interview, 'id'>) => {
    const newInt: Interview = {
      ...int,
      id: `int-${Date.now()}`
    };
    setInterviews(prev => [newInt, ...prev]);
    addAuditLog(`Booked interview slot: ${newInt.roundName} with candidate ${newInt.candidateName}`, 'Scheduler', 'Success');
    spawnNotification(`Interview session locked for ${newInt.candidateName} at ${newInt.time}`, 'success');
  };

  const handleCancelInterview = (id: string) => {
    const deleted = interviews.find(i => i.id === id);
    if (!deleted) return;

    setInterviews(prev => prev.filter(i => i.id !== id));
    addAuditLog(`Cancelled interview slot for ${deleted.candidateName} (${deleted.roundName})`, 'Scheduler', 'Warning');
    spawnNotification(`Interview slot cancelled: ${deleted.candidateName}`, 'warning');
  };

  const handleAddEmployee = (emp: Omit<Employee, 'id'>) => {
    const newEmp: Employee = {
      ...emp,
      id: `emp-${Date.now()}`
    };
    setEmployees(prev => [newEmp, ...prev]);
    addAuditLog(`Provisioned active corporate registry credentials for employee: ${newEmp.name}`, 'Personnel Admin', 'Success');
    spawnNotification(`Corporate profile created for ${newEmp.name} (${newEmp.employeeId})`, 'success');
  };

  const handleRemoveEmployee = (id: string) => {
    const emp = employees.find(e => e.id === id);
    if (!emp) return;

    setEmployees(prev => prev.filter(e => e.id !== id));
    addAuditLog(`De-provisioned and revoked corporate ID security profile for ${emp.name}`, 'Personnel Admin', 'Warning');
    spawnNotification(`Employee credentials deleted: ${emp.name}`, 'warning');
  };

  const handleAddImportJob = (job: ImportJob) => {
    setImportJobs(prev => [job, ...prev]);
  };

  // Notification actions
  const markNotificationAsRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, unread: false } : n));
  };

  const clearNotifications = () => {
    setNotifications([]);
  };

  const activeCandidate = candidates.find(c => c.id === selectedCandidateId) || candidates[0] || null;

  // View Routing Render Block
  const renderWorkspaceTab = () => {
    switch (currentTab) {
      case 'overview':
        return (
          <Overview
            candidates={candidates}
            interviews={interviews}
            importJobs={importJobs}
            onChangeTab={setCurrentTab}
            onSelectCandidate={setSelectedCandidateId}
            currentUser={currentUser}
          />
        );
      case 'pipeline':
        return (
          <CandidatePipeline
            candidates={candidates}
            onUpdateCandidateStatus={updateCandidateStatus}
            onAddCandidate={handleAddCandidate}
            onSelectCandidate={setSelectedCandidateId}
            onChangeTab={setCurrentTab}
            onDeleteCandidate={handleDeleteCandidate}
          />
        );
      case 'candidate-profile':
        return (
          <CandidateProfile
            candidate={activeCandidate}
            onBackToPipeline={() => setCurrentTab('pipeline')}
            onUpdateStatus={updateCandidateStatus}
            onAddTimelineEvent={addCandidateTimelineEvent}
            currentUser={currentUser}
          />
        );
      case 'import':
        return (
          <NaukriImport
            onAddBulkCandidates={handleAddBulkCandidates}
            onAddImportJob={handleAddImportJob}
            currentUser={currentUser}
          />
        );
      case 'interviews':
        return (
          <InterviewScheduler
            interviews={interviews}
            candidates={candidates}
            employees={employees}
            onAddInterview={handleAddInterview}
            onCancelInterview={handleCancelInterview}
          />
        );
      case 'vault':
        return (
          <DocumentVault
            candidates={candidates}
            currentUser={currentUser}
          />
        );
      case 'admin':
        return (
          <AdminConsole
            auditLogs={auditLogs}
            employees={employees}
            onAddAuditLog={addAuditLog}
          />
        );
      default:
        return <div className="text-zinc-500 font-sans p-6">Invalid view screen mapping.</div>;
    }
  };

  // If user session is inactive, show Sign In/Join portal
  if (!currentUser) {
    return (
      <div id="auth-portal" className="bg-[#07090e]">
        <AuthScreens onLoginSuccess={handleLoginSuccess} />
      </div>
    );
  }

  return (
    <div className="flex h-screen overflow-hidden bg-[#07090f] text-zinc-200 antialiased font-sans" id="app-workspace-root">
      
      {/* Collapsible left navigation panel */}
      <Sidebar
        currentTab={currentTab}
        onChangeTab={setCurrentTab}
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
        currentUser={currentUser}
        onLogout={handleLogout}
      />

      {/* Main workspace viewport area (Topbar + scrollable container) */}
      <div className="flex-1 flex flex-col h-screen overflow-hidden relative">
        
        {/* Informational global header top panel */}
        <Topbar
          notifications={notifications}
          onMarkNotificationAsRead={markNotificationAsRead}
          onClearNotifications={clearNotifications}
          currentUser={currentUser}
          selectedHub={selectedHub}
          onChangeHub={setSelectedHub}
        />

        {/* Core content dynamic router box */}
        <main className="flex-1 overflow-y-auto p-6 bg-[#080a0e] relative z-20">
          <div className="max-w-7xl mx-auto pb-12 animate-fade-in">
            {renderWorkspaceTab()}
          </div>
        </main>

      </div>

    </div>
  );
}
