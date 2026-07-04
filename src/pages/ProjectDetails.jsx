import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { 
  ArrowLeft, 
  MapPin, 
  IndianRupee, 
  ShieldCheck, 
  Camera, 
  FileText, 
  Database,
  Blocks,
  Download,
  AlertTriangle,
  Copy,
  CheckCircle,
  HelpCircle
} from 'lucide-react';

export default function ProjectDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { projects, complaints, verifyProjectOnBlockchain } = useApp();

  const project = projects.find(p => p.id === id);
  const [isCopied, setIsCopied] = useState("");
  const [isVerifying, setIsVerifying] = useState(false);

  if (!project) {
    return (
      <div className="bg-white border border-govBorder rounded-lg p-12 text-center shadow-sm max-w-lg mx-auto mt-10">
        <AlertTriangle className="w-12 h-12 text-govDanger mx-auto mb-3" />
        <h2 className="text-lg font-bold text-govPrimary mb-1">Project Not Found</h2>
        <p className="text-xs text-govTextSecondary mb-6">
          The requested project ID does not exist in the blockchain ledger database.
        </p>
        <Link to="/" className="bg-govPrimary text-white text-xs font-bold px-4 py-2 rounded">
          Return Home
        </Link>
      </div>
    );
  }

  // Filter complaints associated with this project
  const projectComplaints = complaints.filter(c => c.projectId === project.id);

  const handleCopy = (text, type) => {
    navigator.clipboard.writeText(text);
    setIsCopied(type);
    setTimeout(() => setIsCopied(""), 2000);
  };

  const handleVerify = () => {
    setIsVerifying(true);
    verifyProjectOnBlockchain(project.id, () => {
      setIsVerifying(false);
    });
  };

  // Financial calculations
  const spendRatio = project.fundReleased > 0 ? (project.fundUsed / project.fundReleased) * 100 : 0;
  const budgetReleasedRatio = (project.fundReleased / project.budget) * 100;

  return (
    <div className="flex-1 flex flex-col space-y-6">
      
      {/* Page header and back button */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-govBorder pb-4 space-y-3 md:space-y-0">
        <button
          onClick={() => navigate(-1)}
          className="text-xs font-bold text-govPrimary hover:underline flex items-center space-x-1.5 focus:outline-none"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Registry</span>
        </button>

        <button
          onClick={handleVerify}
          disabled={isVerifying}
          className="bg-amber-50 border border-amber-300 hover:bg-amber-100 text-amber-800 text-xs font-bold px-4 py-2 rounded transition flex items-center space-x-2 focus:outline-none disabled:bg-gray-100"
        >
          {isVerifying ? (
            <span className="w-4 h-4 rounded-full border-2 border-amber-600 border-t-transparent animate-spin"></span>
          ) : (
            <ShieldCheck className="w-4 h-4 text-amber-600" />
          )}
          <span>{isVerifying ? 'Verifying Node...' : 'Verify Cryptographic Hash'}</span>
        </button>
      </div>

      {/* PROJECT PRIMARY INFO HEADER */}
      <div className="bg-white border border-govBorder rounded-lg p-6 shadow-sm">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-4">
          <div>
            <div className="flex items-center space-x-2 mb-1.5">
              <span className="bg-govPrimary text-white text-[10px] font-mono font-bold px-2 py-0.5 rounded">
                {project.id}
              </span>
              <span className="text-xs text-govTextSecondary font-bold bg-gray-100 px-2 py-0.5 rounded uppercase">
                {project.department}
              </span>
            </div>
            <h1 className="text-lg md:text-xl font-black text-govPrimary leading-snug">
              {project.projectName}
            </h1>
          </div>
          
          <span className={`px-3 py-1 rounded-full text-xs font-bold border shrink-0 ${
            project.status === 'Audited' ? 'bg-emerald-50 text-emerald-800 border-emerald-300' :
            project.status === 'Completed' ? 'bg-blue-50 text-blue-800 border-blue-300' :
            'bg-amber-50 text-amber-800 border-amber-300'
          }`}>
            Status: {project.status}
          </span>
        </div>

        {/* Project Meta Details GRID */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 border-t border-gray-100 pt-4 text-xs">
          <div className="flex items-start space-x-2.5">
            <MapPin className="w-4 h-4 text-govSecondary shrink-0 mt-0.5" />
            <div>
              <span className="text-[10px] text-govTextSecondary uppercase block font-bold">Physical Location</span>
              <strong className="text-govTextPrimary">{project.village}, {project.district}, {project.state}</strong>
              <span className="block text-[10px] text-gray-500 font-mono mt-0.5">GPS: {project.latitude}, {project.longitude}</span>
            </div>
          </div>

          <div className="flex items-start space-x-2.5">
            <Database className="w-4 h-4 text-govSecondary shrink-0 mt-0.5" />
            <div>
              <span className="text-[10px] text-govTextSecondary uppercase block font-bold">Ledger Transactions</span>
              <div className="flex items-center space-x-1.5">
                <span className="font-mono text-emerald-700 font-bold truncate max-w-[120px]" title={project.blockchainHash}>
                  {project.blockchainHash}
                </span>
                <button
                  onClick={() => handleCopy(project.blockchainHash, "hash")}
                  className="p-1 hover:bg-gray-100 rounded text-gray-400 hover:text-gray-600 focus:outline-none"
                  title="Copy Hash"
                >
                  <Copy className="w-3.5 h-3.5" />
                </button>
                {isCopied === 'hash' && <span className="text-[9px] text-emerald-600 font-bold">Copied!</span>}
              </div>
            </div>
          </div>

          <div className="flex items-start space-x-2.5">
            <Blocks className="w-4 h-4 text-govSecondary shrink-0 mt-0.5" />
            <div>
              <span className="text-[10px] text-govTextSecondary uppercase block font-bold">IPFS Metadata Pointer</span>
              <div className="flex items-center space-x-1.5">
                <span className="font-mono text-govSecondary truncate max-w-[120px]" title={project.IPFSHash}>
                  {project.IPFSHash}
                </span>
                <button
                  onClick={() => handleCopy(project.IPFSHash, "ipfs")}
                  className="p-1 hover:bg-gray-100 rounded text-gray-400 hover:text-gray-600 focus:outline-none"
                  title="Copy IPFS address"
                >
                  <Copy className="w-3.5 h-3.5" />
                </button>
                {isCopied === 'ipfs' && <span className="text-[9px] text-emerald-600 font-bold">Copied!</span>}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* DUAL DIVISION COLUMN (Financials vs Timeline) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* LEFT COLUMN: FINANCIALS AND GEO-TAGGING */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* 1. FINANCIAL FLOW CHART */}
          <div className="bg-white border border-govBorder rounded-lg p-5 shadow-sm space-y-4">
            <h2 className="text-sm font-bold text-govPrimary flex items-center pb-2 border-b border-gray-100">
              <IndianRupee className="w-4.5 h-4.5 text-govAccent mr-1.5" />
              Administrative Financial Ledger
            </h2>

            {/* Financial Stats */}
            <div className="grid grid-cols-3 gap-4 text-center">
              <div className="bg-govBackground p-3 rounded border border-govBorder">
                <span className="text-[10px] text-govTextSecondary font-bold uppercase block mb-1">Sanctioned Budget</span>
                <strong className="text-govPrimary text-sm font-black">₹{project.budget.toLocaleString()}</strong>
              </div>
              <div className="bg-govBackground p-3 rounded border border-govBorder">
                <span className="text-[10px] text-govTextSecondary font-bold uppercase block mb-1">Disbursed Funds</span>
                <strong className="text-govPrimary text-sm font-black">₹{project.fundReleased.toLocaleString()}</strong>
              </div>
              <div className="bg-govBackground p-3 rounded border border-govBorder">
                <span className="text-[10px] text-govTextSecondary font-bold uppercase block mb-1">Utilized Funds</span>
                <strong className="text-govPrimary text-sm font-black">₹{project.fundUsed.toLocaleString()}</strong>
              </div>
            </div>

            {/* Visual disbursement scale */}
            <div className="space-y-3 pt-2 text-xs">
              <div>
                <div className="flex justify-between font-semibold text-govTextSecondary mb-1.5">
                  <span>Budget Disbursed (Released) ratio</span>
                  <span>{Math.round(budgetReleasedRatio)}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-govPrimary h-2 rounded-full" style={{ width: `${budgetReleasedRatio}%` }}></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between font-semibold text-govTextSecondary mb-1.5">
                  <span>Fund Released to Utilization ratio</span>
                  <span>{Math.round(spendRatio)}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-govSuccess h-2 rounded-full" style={{ width: `${spendRatio}%` }}></div>
                </div>
              </div>
            </div>
          </div>

          {/* 2. GEO-TAGGED IMAGE REGISTER */}
          <div className="bg-white border border-govBorder rounded-lg p-5 shadow-sm space-y-4">
            <h2 className="text-sm font-bold text-govPrimary flex items-center pb-2 border-b border-gray-100">
              <Camera className="w-4.5 h-4.5 text-govAccent mr-1.5" />
              Geo-Tagged Photo Verification Registry
            </h2>

            {project.geoTaggedImages.length === 0 ? (
              <div className="p-6 text-center text-xs text-govTextSecondary">
                No geo-tagged photographs registered yet. Awaiting construction milestones.
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {project.geoTaggedImages.map((img, i) => (
                  <div key={i} className="border border-govBorder rounded-lg overflow-hidden bg-govBackground flex flex-col shadow-sm">
                    <img 
                      src={img.url} 
                      alt="Geo proof" 
                      className="w-full h-40 object-cover border-b border-govBorder"
                    />
                    <div className="p-3 text-[11px] space-y-2">
                      <span className="font-bold text-govTextPrimary block leading-snug">{img.description}</span>
                      
                      <div className="space-y-0.5 text-govTextSecondary">
                        <div>GPS: <strong className="text-govTextPrimary font-mono">{img.latitude}, {img.longitude}</strong></div>
                        <div>Logged: <span className="text-govTextPrimary">{img.timestamp}</span></div>
                      </div>

                      <div className="flex justify-between items-center border-t border-gray-200 pt-2 text-[10px] font-bold text-emerald-800">
                        <span className="flex items-center">
                          <CheckCircle className="w-3.5 h-3.5 text-govSuccess mr-1" />
                          Validated
                        </span>
                        <code className="bg-emerald-50 px-1 py-0.5 rounded text-[9px]">Node Verified</code>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* 3. IPFS ARCHIVE DOCUMENTS */}
          <div className="bg-white border border-govBorder rounded-lg p-5 shadow-sm space-y-4">
            <h2 className="text-sm font-bold text-govPrimary flex items-center pb-2 border-b border-gray-100">
              <FileText className="w-4.5 h-4.5 text-govAccent mr-1.5" />
              Government Feasibility & Audit Documents
            </h2>

            <div className="space-y-2.5 text-xs">
              {project.documents.map((doc, idx) => (
                <div key={idx} className="flex justify-between items-center p-3 border border-govBorder rounded-lg bg-govBackground shadow-sm">
                  <div className="flex items-center space-x-3 max-w-[70%]">
                    <FileText className="w-5 h-5 text-govPrimary shrink-0" />
                    <div className="min-w-0">
                      <span className="font-bold text-govTextPrimary block truncate" title={doc.name}>
                        {doc.name}
                      </span>
                      <span className="text-[10px] text-govTextSecondary block font-mono truncate">IPFS: {doc.ipfs}</span>
                    </div>
                  </div>
                  
                  <button 
                    onClick={() => handleCopy(doc.ipfs, `doc-${idx}`)}
                    className="bg-white hover:bg-gray-50 border border-govBorder text-govTextPrimary text-[10px] font-bold px-2.5 py-1.5 rounded transition flex items-center space-x-1.5 focus:outline-none"
                  >
                    <Download className="w-3.5 h-3.5 text-govSecondary" />
                    <span>{isCopied === `doc-${idx}` ? 'Copied' : 'Download (Mock)'}</span>
                  </button>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* RIGHT COLUMN: LEDGER HISTORY & COMPLAINTS */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* 1. LEDGER TRANSACTION TIMELINE */}
          <div className="bg-white border border-govBorder rounded-lg p-5 shadow-sm space-y-5">
            <h2 className="text-sm font-bold text-govPrimary flex items-center pb-2 border-b border-gray-100">
              <Blocks className="w-4.5 h-4.5 text-govAccent mr-1.5" />
              Cryptographic Ledger Milestone History
            </h2>

            {/* Vertical timeline stack */}
            <div className="relative border-l border-govBorder pl-4 space-y-6 text-xs">
              {project.timeline.map((log, index) => (
                <div key={index} className="relative">
                  {/* Timeline dot */}
                  <span className="absolute -left-6.5 top-0.5 bg-govPrimary text-white rounded-full p-0.5 border border-white shrink-0 z-10">
                    <div className="w-1.5 h-1.5 bg-govAccent rounded-full"></div>
                  </span>
                  
                  <div className="space-y-1.5">
                    <span className="text-[10px] text-govTextSecondary font-bold block">{log.date}</span>
                    <strong className="text-govTextPrimary block leading-snug">{log.title}</strong>
                    <p className="text-govTextSecondary leading-relaxed">{log.description}</p>
                    
                    {log.blockNumber && (
                      <div className="flex flex-wrap gap-2 text-[9px] font-mono text-gray-500 bg-govBackground p-1.5 rounded border border-gray-200">
                        <div>
                          <span>Block: </span>
                          <strong className="text-govPrimary">#{log.blockNumber}</strong>
                        </div>
                        <div>
                          <span>Tx Hash: </span>
                          <strong className="text-emerald-700">{log.txHash}</strong>
                        </div>
                      </div>
                    )}

                    {log.image && (
                      <img 
                        src={log.image} 
                        alt="Milestone snapshot" 
                        className="w-full h-24 object-cover rounded border border-govBorder mt-1.5"
                      />
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 2. CITIZEN COMPLAINT TRAIL */}
          <div className="bg-white border border-govBorder rounded-lg p-5 shadow-sm space-y-4">
            <h2 className="text-sm font-bold text-govPrimary flex items-center pb-2 border-b border-gray-100">
              <AlertTriangle className="w-4.5 h-4.5 text-govDanger mr-1.5" />
              Active Grievance Redressal Audits
            </h2>

            {projectComplaints.length === 0 ? (
              <div className="p-4 text-center text-xs text-govTextSecondary">
                No citizen complaints registered against this project.
              </div>
            ) : (
              <div className="space-y-3">
                {projectComplaints.map((c) => (
                  <div key={c.id} className="border border-govBorder rounded-lg p-3 bg-govBackground space-y-2 text-xs">
                    <div className="flex justify-between items-center">
                      <span className="font-mono text-[9px] text-gray-500">{c.trackingNumber}</span>
                      <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded border ${
                        c.status === 'Resolved' ? 'bg-emerald-100 text-emerald-800 border-emerald-300' : 'bg-red-100 text-red-800 border-red-300'
                      }`}>
                        {c.status}
                      </span>
                    </div>
                    
                    <strong className="text-govTextPrimary font-bold block">{c.category}</strong>
                    <p className="text-govTextSecondary leading-relaxed text-[11px]">{c.description}</p>
                    
                    {/* Complaint history logs summary */}
                    <div className="border-t border-gray-200 pt-2 text-[10px] text-govTextSecondary space-y-1">
                      <div>Logged by: <span className="text-govTextPrimary font-medium">{c.citizenName}</span></div>
                      <div>Date filed: <span className="text-govTextPrimary font-medium">{c.dateFiled}</span></div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>

      </div>

    </div>
  );
}
