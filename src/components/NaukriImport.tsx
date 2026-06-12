import React, { useState } from 'react';
import { 
  UploadCloud, 
  CheckCircle, 
  ArrowRight, 
  FileSpreadsheet, 
  ListRestart, 
  TableProperties, 
  Play, 
  Activity, 
  ChevronRight,
  Sparkles,
  RefreshCcw,
  AlertCircle
} from 'lucide-react';
import { ImportJob, Candidate } from '../types';

interface NaukriImportProps {
  onAddBulkCandidates: (candidates: Omit<Candidate, 'id' | 'timeline' | 'interviewHistory'>[]) => void;
  onAddImportJob: (job: ImportJob) => void;
  currentUser: { name: string; email: string; role: string } | null;
}

const mockCSVRows = [
  { Name: "Praveen Kumar", Email: "praveen.k@example.com", Phone: "+91 94440 98765", Role: "DevOps Engineer", Experience: "5", Company: "Cognizant Technology Solutions", Skills: "AWS, Kubernetes, Terraform", Location: "Chennai Hub - OMR" },
  { Name: "Divya Balagopal", Email: "divya.balagopal@example.com", Phone: "+91 98842 11223", Role: "Senior Python Developer", Experience: "7", Company: "Mindtree Technologies", Skills: "Python, Django, PostgreSQL", Location: "Bangalore Hub" },
  { Name: "Muthu Selvan", Email: "muthu.s@example.com", Phone: "+91 97901 54321", Role: "Senior QA Systems Specialist", Experience: "4", Company: "Tech Mahindra Chennai", Skills: "Selenium, Playwright, Python", Location: "Chennai Hub - OMR" },
  { Name: "Shruthi Ramnath", Email: "shruthi.ramnath@example.com", Phone: "+91 90031 99887", Role: "Staff Scrum Manager", Experience: "9", Company: "Zoho India", Skills: "Agile, Jira, Product Delivery", Location: "Chennai Hub - OMR" }
];

export default function NaukriImport({
  onAddBulkCandidates,
  onAddImportJob,
  currentUser
}: NaukriImportProps) {
  
  // Wizards stages: 1 = upload, 2 = mapping, 3 = preview, 4 = complete
  const [step, setStep] = useState(1);
  const [dragActive, setDragActive] = useState(false);
  const [fileName, setFileName] = useState('');
  const [fileSize, setFileSize] = useState('');
  const [mappingConfig, setMappingConfig] = useState({
    nameCol: 'Name',
    emailCol: 'Email',
    phoneCol: 'Phone',
    roleCol: 'Role',
    expCol: 'Experience',
    companyCol: 'Company',
    skillsCol: 'Skills',
    locationCol: 'Location'
  });
  
  const [animatingParse, setAnimatingParse] = useState(false);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      loadMockFile(file.name, (file.size / 1024).toFixed(1) + ' KB');
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      loadMockFile(file.name, (file.size / 1024).toFixed(1) + ' KB');
    }
  };

  const loadMockFile = (name: string, size: string) => {
    setFileName(name);
    setFileSize(size);
    setStep(2);
  };

  const loadDefaultDummyCSV = () => {
    loadMockFile('naukri_cv_ingest_chennai_OMR_latest.csv', '14.2 KB');
  };

  const executeDataParseAndPreview = () => {
    setAnimatingParse(true);
    setTimeout(() => {
      setAnimatingParse(false);
      setStep(3);
    }, 1200);
  };

  const finalizeBulkIngestion = () => {
    // Generate bulk instances
    const finalizedCandidates = mockCSVRows.map(row => ({
      name: row.Name,
      email: row.Email,
      phone: row.Phone,
      role: row.Role,
      department: row.Role.includes('Manager') ? 'Product Management' : 'Engineering',
      domain: row.Skills,
      status: 'Applied' as Candidate['status'],
      experience: Number(row.Experience),
      currentCompany: row.Company,
      location: row.Location,
      photoUrl: `https://images.unsplash.com/photo-${1500000000000 + Math.floor(Math.random()*1000000)}?w=150&auto=format&fit=crop&q=80`,
      summary: `${row.Name} is high-availability software expert specializing in ${row.Skills}. Auto parsed from CSV, loaded at OMR Hub.`,
      education: {
        degree: "B.Tech in Engineering",
        university: "College of Engineering Guindy (Anna University)",
        year: "2019"
      },
      skills: row.Skills.split(',').map(s => s.trim()),
      dateApplied: new Date().toISOString().split('T')[0],
      rating: 4.2
    }));

    onAddBulkCandidates(finalizedCandidates);

    // Write to reports logger session
    onAddImportJob({
      id: `job-${Date.now()}`,
      fileName: fileName,
      importDate: new Date().toISOString().replace('T', ' ').substring(0, 16),
      parsedCount: finalizedCandidates.length,
      status: 'completed',
      importedBy: currentUser?.name || 'Sowmya Rajan',
      department: 'Engineering / Multi'
    });

    setStep(4);
  };

  return (
    <div className="space-y-6 font-sans select-none">
      
      {/* Page Title */}
      <div className="flex justify-between items-center pb-4 border-b border-zinc-805">
        <div>
          <h1 className="text-xl font-bold font-sans tracking-tight text-white flex items-center gap-2">
            <span>Naukri Candidate Import Center</span>
            <span className="text-xs bg-blue-900/30 text-blue-400 border border-blue-500/20 px-2.5 py-0.5 rounded-full font-mono uppercase font-normal">
              Wizard
            </span>
          </h1>
          <p className="text-xs text-zinc-400 mt-1">
            Bulk-ingest Active Jobseeker spreadsheets using our column alignment engine.
          </p>
        </div>

        {/* Wizard Progression Breadcrumb */}
        <div className="flex items-center gap-2.5 text-xs font-mono">
          <div className={`p-1.5 px-3 rounded-lg border ${step >= 1 ? 'bg-blue-950/30 text-blue-400 border-blue-900/40 font-bold' : 'bg-transparent text-zinc-600 border-zinc-800'}`}>1. Upload</div>
          <ChevronRight className="w-3.5 h-3.5 text-zinc-600" />
          <div className={`p-1.5 px-3 rounded-lg border ${step >= 2 ? 'bg-blue-950/30 text-blue-400 border-blue-900/40 font-bold' : 'bg-transparent text-zinc-600 border-zinc-800'}`}>2. Map</div>
          <ChevronRight className="w-3.5 h-3.5 text-zinc-600" />
          <div className={`p-1.5 px-3 rounded-lg border ${step >= 3 ? 'bg-blue-950/30 text-blue-400 border-blue-900/40 font-bold' : 'bg-transparent text-zinc-600 border-zinc-800'}`}>3. Review</div>
        </div>
      </div>

      {step === 1 && (
        <div 
          className="space-y-6"
          id="naukri-step-upload"
        >
          {/* Main Drop Area */}
          <div
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
            className={`border-2 border-dashed rounded-xl p-12 text-center transition-all ${
              dragActive 
                ? 'border-blue-500 bg-blue-950/10' 
                : 'border-zinc-800 hover:border-zinc-700 bg-zinc-950/20'
            }`}
          >
            <UploadCloud className="w-12 h-12 text-zinc-500 mx-auto mb-4" />
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-2">Drop your Naukri CSV here</h3>
            <p className="text-xs text-zinc-500 max-w-sm mx-auto mb-6">
              Supports CSV, XLS, XLSX exports directly from Naukri Resdex, or other candidate database tables.
            </p>

            <div className="flex flex-col sm:flex-row gap-3.5 items-center justify-center">
              <label className="bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs px-5 py-2.5 rounded-lg cursor-pointer transition-colors">
                Browse System Files
                <input 
                  type="file" 
                  accept=".csv,.xls,.xlsx" 
                  className="hidden" 
                  onChange={handleFileSelect} 
                />
              </label>
              
              <button
                type="button"
                onClick={loadDefaultDummyCSV}
                className="bg-zinc-850 hover:bg-zinc-800 text-zinc-300 border border-zinc-800 px-4 py-2.5 rounded-lg text-xs font-mono transition-colors cursor-pointer"
                id="btn-simulate-csv-import"
              >
                SIMULATE RESDEX CSV INBOX
              </button>
            </div>
          </div>

          <div className="bg-[#0b0e14]/50 border border-zinc-805 p-4 rounded-xl flex gap-3 text-xs text-zinc-500">
            <AlertCircle className="w-5 h-5 text-zinc-600 shrink-0 mt-0.5" />
            <span>
              The import wizard includes fully automated field parsing. However, column layouts vary depending on standard, premium or regional Resdex subscription packages. If parsing fails, use the Map columns step to realign manually.
            </span>
          </div>
        </div>
      )}

      {step === 2 && (
        <div 
          className="bg-[#0d1117] border border-zinc-800 p-6 rounded-xl space-y-6"
          id="naukri-step-mapping"
        >
          <div className="flex items-center gap-2 pb-4 border-b border-zinc-800">
            <TableProperties className="w-4 h-4 text-blue-400" />
            <h3 className="text-xs font-semibold text-white uppercase tracking-wider">Map CSV Columns to System Schema</h3>
          </div>

          <p className="text-xs text-zinc-400 leading-normal">
            The platform auto-detected column fields in <strong className="text-zinc-200 font-mono font-normal">{fileName} ({fileSize})</strong>. Match each system attribute below to your uploaded file column headers.
          </p>

          {/* Mapping Table */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            {/* Field match 1 */}
            <div className="bg-[#12161f] p-3.5 border border-zinc-805 rounded-xl flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-bold text-white uppercase tracking-wider">Full Candidate Name</p>
                <p className="text-[10px] text-zinc-500">Target Field: name: string</p>
              </div>
              <select
                value={mappingConfig.nameCol}
                onChange={(e) => setMappingConfig({ ...mappingConfig, nameCol: e.target.value })}
                className="bg-[#161b22] border border-zinc-800 rounded px-2 py-1 text-xs text-white focus:outline-none"
              >
                <option value="Name">Name (Matched)</option>
                <option value="ID">ID</option>
                <option value="Email_ID">Email_ID</option>
              </select>
            </div>

            {/* Field match 2 */}
            <div className="bg-[#12161f] p-3.5 border border-zinc-805 rounded-xl flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-bold text-white uppercase tracking-wider">Communication Email</p>
                <p className="text-[10px] text-zinc-500">Target Field: email: string</p>
              </div>
              <select
                value={mappingConfig.emailCol}
                onChange={(e) => setMappingConfig({ ...mappingConfig, emailCol: e.target.value })}
                className="bg-[#161b22] border border-zinc-800 rounded px-2 py-1 text-xs text-white focus:outline-none"
              >
                <option value="Email">Email (Matched)</option>
                <option value="CandidateEmail">CandidateEmail</option>
              </select>
            </div>

            {/* Field match 3 */}
            <div className="bg-[#12161f] p-3.5 border border-zinc-805 rounded-xl flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-bold text-white uppercase tracking-wider">Phone Index</p>
                <p className="text-[10px] text-zinc-500">Target Field: phone: string</p>
              </div>
              <select
                value={mappingConfig.phoneCol}
                onChange={(e) => setMappingConfig({ ...mappingConfig, phoneCol: e.target.value })}
                className="bg-[#161b22] border border-zinc-800 rounded px-2 py-1 text-xs text-white focus:outline-none"
              >
                <option value="Phone">Phone (Matched)</option>
                <option value="PrimaryNo">PrimaryNo</option>
              </select>
            </div>

            {/* Field match 4 */}
            <div className="bg-[#12161f] p-3.5 border border-zinc-805 rounded-xl flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-bold text-white uppercase tracking-wider">Functional Role Title</p>
                <p className="text-[10px] text-zinc-500">Target Field: role: string</p>
              </div>
              <select
                value={mappingConfig.roleCol}
                onChange={(e) => setMappingConfig({ ...mappingConfig, roleCol: e.target.value })}
                className="bg-[#161b22] border border-zinc-800 rounded px-2 py-1 text-xs text-white focus:outline-none"
              >
                <option value="Role">Role (Matched)</option>
                <option value="Designation">Designation</option>
              </select>
            </div>

            {/* Field match 5 */}
            <div className="bg-[#12161f] p-3.5 border border-zinc-805 rounded-xl flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-bold text-white uppercase tracking-wider">Professional Experience (Yrs)</p>
                <p className="text-[10px] text-zinc-500">Target Field: experience: number</p>
              </div>
              <select
                value={mappingConfig.expCol}
                onChange={(e) => setMappingConfig({ ...mappingConfig, expCol: e.target.value })}
                className="bg-[#161b22] border border-zinc-800 rounded px-2 py-1 text-xs text-white focus:outline-none"
              >
                <option value="Experience">Experience (Matched)</option>
                <option value="Total_Exp">Total_Exp</option>
              </select>
            </div>

            {/* Field match 6 */}
            <div className="bg-[#12161f] p-3.5 border border-zinc-805 rounded-xl flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-bold text-white uppercase tracking-wider">Prior corporate Employer</p>
                <p className="text-[10px] text-zinc-500">Target Field: currentCompany: string</p>
              </div>
              <select
                value={mappingConfig.companyCol}
                onChange={(e) => setMappingConfig({ ...mappingConfig, companyCol: e.target.value })}
                className="bg-[#161b22] border border-zinc-800 rounded px-2 py-1 text-xs text-white focus:outline-none"
              >
                <option value="Company">Company (Matched)</option>
                <option value="PastCompany">PastCompany</option>
              </select>
            </div>

          </div>

          <div className="flex gap-2 justify-end pt-4 border-t border-zinc-800">
            <button
              onClick={() => setStep(1)}
              className="bg-zinc-800 hover:bg-zinc-700 text-zinc-400 hover:text-white px-4 py-2 rounded-lg text-xs"
              id="mapping-btn-back"
            >
              Reset upload
            </button>
            <button
              onClick={executeDataParseAndPreview}
              disabled={animatingParse}
              className="bg-blue-600 hover:bg-blue-500 text-white font-medium text-xs px-5 py-2 rounded-lg flex items-center gap-1 cursor-pointer"
              id="btn-process-column-mapping"
            >
              {animatingParse ? (
                <>
                  <RefreshCcw className="w-3.5 h-3.5 animate-spin" />
                  <span>Aligning matrices...</span>
                </>
              ) : (
                <>
                  <span>Align & Parse Rows</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        </div>
      )}

      {step === 3 && (
        <div 
          className="bg-[#0d1117] border border-zinc-800 p-5 rounded-xl space-y-6"
          id="naukri-step-review"
        >
          <div className="flex items-center justify-between pb-3 border-b border-zinc-808">
            <div className="flex items-center gap-2">
              <TableProperties className="w-4 h-4 text-emerald-400" />
              <h3 className="text-xs font-semibold text-white uppercase tracking-wider">Preview parsed records ({mockCSVRows.length} candidates found)</h3>
            </div>
            <span className="text-[10px] font-mono bg-emerald-950 text-emerald-400 border border-emerald-900/60 rounded px-2 py-0.5">
              Verified compliant
            </span>
          </div>

          {/* Parsed grid table */}
          <div className="overflow-x-auto border border-zinc-800 rounded-lg">
            <table className="w-full text-left border-collapse font-sans">
              <thead>
                <tr className="bg-[#12161f] border-b border-zinc-800 text-[10px] font-mono text-zinc-500 uppercase">
                  <th className="p-3">Candidate</th>
                  <th className="p-3">Comm. Credentials</th>
                  <th className="p-3">Core Stack</th>
                  <th className="p-3">Exp</th>
                  <th className="p-3">Corporate Location</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800/60 text-xs">
                {mockCSVRows.map((row, idx) => (
                  <tr key={idx} className="hover:bg-zinc-950/20 text-zinc-200">
                    <td className="p-3 font-semibold text-white">
                      <p>{row.Name}</p>
                      <span className="text-[10px] text-zinc-400 font-mono font-normal">{row.Company}</span>
                    </td>
                    <td className="p-3 font-mono text-[11px]">
                      <p>{row.Email}</p>
                      <p className="text-zinc-500 text-[10px] mt-0.5">{row.Phone}</p>
                    </td>
                    <td className="p-3">
                      <p className="text-white font-sans">{row.Role}</p>
                      <div className="flex flex-wrap gap-1 mt-1 text-[9px] text-zinc-500 font-mono">
                        {row.Skills.split(',').slice(0, 2).map((s, si) => (
                          <span key={si} className="bg-zinc-800 rounded px-1.5 py-0.5">{s.trim()}</span>
                        ))}
                      </div>
                    </td>
                    <td className="p-3 font-mono text-zinc-300">{row.Experience} Yrs</td>
                    <td className="p-3 text-zinc-400 font-mono text-[11px]">{row.Location}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex gap-2.5 justify-end pt-3 border-t border-zinc-800">
            <button
              onClick={() => setStep(2)}
              className="bg-zinc-800 hover:bg-zinc-700 text-zinc-400 hover:text-white px-4 py-2.5 rounded-lg text-xs"
              id="preview-btn-back-to-mapping"
            >
              Adjust Alignment
            </button>
            <button
              onClick={finalizeBulkIngestion}
              className="bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs px-5 py-2.5 rounded-lg flex items-center gap-1.5 hover:shadow-lg hover:shadow-emerald-950/20 active:scale-95 transition-all text-center cursor-pointer"
              id="btn-trigger-bulk-ingest"
            >
              <CheckCircle className="w-3.5 h-3.5" />
              <span>Write to Central Recdex Ledger</span>
            </button>
          </div>
        </div>
      )}

      {step === 4 && (
        <div 
          className="bg-[#0d1117] border border-zinc-800 p-8 rounded-xl text-center space-y-6 max-w-lg mx-auto"
          id="naukri-step-complete"
        >
          <div className="w-14 h-14 bg-emerald-950/40 border border-emerald-900 rounded-full flex items-center justify-center mx-auto text-emerald-400">
            <CheckCircle className="w-8 h-8" />
          </div>

          <div>
            <h3 className="text-base font-bold text-white tracking-wide">Data Synchronized Successfully</h3>
            <p className="text-xs text-zinc-400 leading-relaxed mt-2">
              All parsed row records in <strong className="text-zinc-200">{fileName}</strong> were validated and successfully added to the system sandbox.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3.5 bg-zinc-950/40 border border-zinc-900 p-4 rounded-xl text-left font-mono">
            <div>
              <p className="text-[10px] text-zinc-500">ROW INTEGRATION DATE</p>
              <p className="text-xs text-zinc-300 mt-1">Today (Real time)</p>
            </div>
            <div>
              <p className="text-[10px] text-zinc-500">OPERATOR BINDING ID</p>
              <p className="text-xs text-zinc-100 mt-1 select-all font-bold">N_RESDEX_OK_099</p>
            </div>
          </div>

          <button
            onClick={() => setStep(1)}
            className="bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs px-5 py-2.5 rounded-lg transition-colors inline-block cursor-pointer"
            id="btn-wizard-restart"
          >
            Inbound another Resdex CSV
          </button>
        </div>
      )}

    </div>
  );
}
