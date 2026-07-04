import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  UserCheck, 
  IndianRupee, 
  FileCheck, 
  MessageSquare, 
  AlertOctagon, 
  Check, 
  X, 
  PieChart, 
  Database,
  ArrowRight,
  User,
  ShieldCheck,
  Search,
  ExternalLink
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

export default function DistrictDashboard() {
  const { 
    projects, 
    complaints, 
    notifications, 
    approveFundRequest, 
    rejectFundRequest, 
    updateComplaint 
  } = useApp();

  const navigate = useNavigate();

  // Active Tab
  const [activeTab, setActiveTab] = useState("funds"); // funds | complaints | risk | audit

  // Filter search queries
  const [auditQuery, setAuditQuery] = useState("");

  // Complaint Action State
  const [selectedComplaintId, setSelectedComplaintId] = useState(null);
  const [complaintLog, setComplaintLog] = useState("");
  const [complaintStatus, setComplaintStatus] = useState("Reviewed");
  const [showComplaintModal, setShowComplaintModal] = useState(false);

  // Reject Request State
  const [selectedRequest, setSelectedRequest] = useState(null); // { id, projectId, amount }
  const [rejectReason, setRejectReason] = useState("");
  const [showRejectModal, setShowRejectModal] = useState(false);

  // Calculate Metrics
  const pendingFundsRequests = notifications.filter(n => n.role === 'district' && n.metadata);
  const openComplaintsCount = complaints.filter(c => c.status !== 'Resolved').length;

  // Department Distribution data for SVG Chart
  const deptFunding = projects.reduce((acc, p) => {
    acc[p.department] = (acc[p.department] || 0) + p.budget;
    return acc;
  }, {});

  // Scan for Project Risks/Mismatches
  const detectProjectRisks = () => {
    const risks = [];
    projects.forEach(p => {
      // Risk 1: Fund used is greater than fund released
      if (p.fundUsed > p.fundReleased) {
        risks.push({
          projectId: p.id,
          projectName: p.projectName,
          type: "Fund Utilization Mismatch",
          severity: "Critical",
          message: `Spent funds (₹${p.fundUsed.toLocaleString()}) exceed disbursed funds (₹${p.fundReleased.toLocaleString()}). Potential unauthorized local debit.`
        });
      }
      // Risk 2: Budget spending ratio is 20%+ higher than physical completion ratio
      const spendRatio = p.fundReleased > 0 ? (p.fundUsed / p.fundReleased) * 100 : 0;
      if (spendRatio > p.completionPercentage + 25 && p.completionPercentage < 90 && p.fundUsed > 100000) {
        risks.push({
          projectId: p.id,
          projectName: p.projectName,
          type: "Progress Discrepancy",
          severity: "High Warning",
          message: `Funds spent is ${Math.round(spendRatio)}% but physical completion is only ${p.completionPercentage}%. High cost profile relative to material milestones.`
        });
      }
      // Risk 3: Open active complaints
      const activeCmp = complaints.filter(c => c.projectId === p.id && c.status !== 'Resolved');
      if (activeCmp.length > 0) {
        risks.push({
          projectId: p.id,
          projectName: p.projectName,
          type: "Active Citizen Grievance",
          severity: "Warning",
          message: `${activeCmp.length} unresolved citizen complaints pending regarding material quality or financial records.`
        });
      }
    });
    return risks;
  };

  const projectRisks = detectProjectRisks();

  // Audit Logs (Flat list of all project timeline activities)
  const allAuditLogs = projects.flatMap(p => 
    p.timeline.map(t => ({
      ...t,
      projectId: p.id,
      projectName: p.projectName
    }))
  ).sort((a, b) => b.blockNumber - a.blockNumber);

  const filteredAudits = allAuditLogs.filter(log => 
    log.projectName.toLowerCase().includes(auditQuery.toLowerCase()) ||
    log.projectId.toLowerCase().includes(auditQuery.toLowerCase()) ||
    (log.txHash && log.txHash.toLowerCase().includes(auditQuery.toLowerCase()))
  );

  const handleApproveFund = (notifId, projId, amount) => {
    approveFundRequest(notifId, projId, amount);
  };

  const handleOpenReject = (notifId, projId, amount) => {
    setSelectedRequest({ notifId, projId, amount });
    setShowRejectModal(true);
  };

  const handleRejectConfirm = (e) => {
    e.preventDefault();
    if (!selectedRequest || !rejectReason) return;
    rejectFundRequest(selectedRequest.notifId, selectedRequest.projId, selectedRequest.amount, rejectReason);
    setRejectReason("");
    setShowRejectModal(false);
    setSelectedRequest(null);
  };

  const handleOpenComplaintAction = (cmpId) => {
    setSelectedComplaintId(cmpId);
    setShowComplaintModal(true);
  };

  const handleComplaintActionConfirm = (e) => {
    e.preventDefault();
    if (!selectedComplaintId || !complaintLog) return;
    updateComplaint(selectedComplaintId, complaintStatus, complaintLog);
    setComplaintLog("");
    setShowComplaintModal(false);
    setSelectedComplaintId(null);
  };

  return (
    <div className="flex-1 flex flex-col space-y-6">
      
      {/* Header */}
      <div className="border-b border-govBorder pb-4">
        <h1 className="text-xl md:text-2xl font-black text-govPrimary flex items-center">
          <UserCheck className="w-6 h-6 text-govAccent mr-2" />
          District Supervisory Dashboard
        </h1>
        <p className="text-xs text-govTextSecondary">
          Review Gram Panchayat funds release requests, inspect complaints, analyze financial risks, and audit the blockchain registry.
        </p>
      </div>

      {/* METRICS ROW */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white border border-govBorder rounded-lg p-5 shadow-sm flex items-center space-x-4">
          <div className="p-3 bg-red-50 rounded-md">
            <AlertOctagon className="w-6 h-6 text-govDanger" />
          </div>
          <div>
            <span className="text-2xl font-black text-govDanger block">{projectRisks.filter(r => r.severity === 'Critical').length}</span>
            <span className="text-[10px] font-bold text-govTextSecondary uppercase">Critical Risks Detected</span>
          </div>
        </div>

        <div className="bg-white border border-govBorder rounded-lg p-5 shadow-sm flex items-center space-x-4">
          <div className="p-3 bg-amber-50 rounded-md">
            <IndianRupee className="w-6 h-6 text-govWarning" />
          </div>
          <div>
            <span className="text-2xl font-black text-govWarning block">{pendingFundsRequests.length}</span>
            <span className="text-[10px] font-bold text-govTextSecondary uppercase">Pending Disbursals</span>
          </div>
        </div>

        <div className="bg-white border border-govBorder rounded-lg p-5 shadow-sm flex items-center space-x-4">
          <div className="p-3 bg-blue-50 rounded-md">
            <MessageSquare className="w-6 h-6 text-govSecondary" />
          </div>
          <div>
            <span className="text-2xl font-black text-govSecondary block">{openComplaintsCount}</span>
            <span className="text-[10px] font-bold text-govTextSecondary uppercase">Active Grievances</span>
          </div>
        </div>

        <div className="bg-white border border-govBorder rounded-lg p-5 shadow-sm flex items-center space-x-4">
          <div className="p-3 bg-emerald-50 rounded-md">
            <Database className="w-6 h-6 text-govSuccess" />
          </div>
          <div>
            <span className="text-2xl font-black text-govSuccess block">#{allAuditLogs[0]?.blockNumber || '108510'}</span>
            <span className="text-[10px] font-bold text-govTextSecondary uppercase">Consensus Height</span>
          </div>
        </div>
      </div>

      {/* TABS SELECTOR */}
      <div className="border-b border-govBorder flex space-x-4">
        {[
          { id: "funds", name: "Fund Requests", badge: pendingFundsRequests.length, badgeColor: "bg-govWarning" },
          { id: "complaints", name: "Citizen Complaints", badge: openComplaintsCount, badgeColor: "bg-govDanger" },
          { id: "risk", name: "Risk & Anomalies Alert", badge: projectRisks.length, badgeColor: "bg-govDanger" },
          { id: "audit", name: "System Ledger Audit", badge: null }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`py-2.5 px-1 text-xs font-bold border-b-2 transition flex items-center space-x-1.5 focus:outline-none cursor-pointer ${
              activeTab === tab.id 
                ? 'border-govPrimary text-govPrimary font-bold' 
                : 'border-transparent text-govTextSecondary hover:text-govPrimary'
            }`}
          >
            <span>{tab.name}</span>
            {tab.badge !== null && tab.badge > 0 && (
              <span className={`text-[9px] text-white px-1.5 py-0.5 rounded-full font-bold ${tab.badgeColor}`}>
                {tab.badge}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* TAB CONTENT VIEWPORTS */}
      <div className="w-full">
        
        {/* 1. FUND REQUESTS TAB */}
        {activeTab === "funds" && (
          <div className="bg-white border border-govBorder rounded-lg shadow-sm overflow-hidden">
            <div className="px-5 py-4 border-b border-govBorder bg-[#F8FAFC]">
              <h2 className="text-sm font-bold text-govPrimary">Pending Fund Disbursal Requests</h2>
            </div>
            
            {pendingFundsRequests.length === 0 ? (
              <div className="p-8 text-center text-xs text-govTextSecondary">
                No pending fund disbursement requests.
              </div>
            ) : (
              <div className="divide-y divide-gray-100">
                {pendingFundsRequests.map((req) => (
                  <div key={req.id} className="p-4 hover:bg-gray-50 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 text-xs">
                    <div className="max-w-xl">
                      <div className="flex items-center space-x-2 mb-1">
                        <span className="font-mono text-[10px] text-gray-500">{req.metadata.projectId}</span>
                        <span className="bg-amber-100 text-amber-800 border border-amber-300 text-[9px] font-bold px-1.5 py-0.5 rounded">
                          Awaiting Audit Clearance
                        </span>
                      </div>
                      <strong className="text-govPrimary font-bold text-sm block mb-1">
                        {projects.find(p => p.id === req.metadata.projectId)?.projectName}
                      </strong>
                      <p className="text-govTextSecondary">{req.message}</p>
                    </div>

                    <div className="flex items-center space-x-4 shrink-0 w-full md:w-auto justify-between md:justify-end border-t md:border-t-0 pt-3 md:pt-0">
                      <div className="text-right">
                        <span className="text-[10px] block text-govTextSecondary">Request Amount:</span>
                        <strong className="text-govPrimary text-sm font-black flex items-center">
                          <IndianRupee className="w-3.5 h-3.5" />
                          {req.metadata.amount.toLocaleString()}
                        </strong>
                      </div>

                      <div className="flex space-x-2">
                        <button
                          onClick={() => handleApproveFund(req.id, req.metadata.projectId, req.metadata.amount)}
                          className="bg-govSuccess hover:bg-[#226325] text-white p-2 rounded transition flex items-center space-x-1 font-bold focus:outline-none"
                        >
                          <Check className="w-4 h-4" />
                          <span className="text-[10px]">Approve</span>
                        </button>
                        <button
                          onClick={() => handleOpenReject(req.id, req.metadata.projectId, req.metadata.amount)}
                          className="bg-govDanger hover:bg-[#a61f1f] text-white p-2 rounded transition flex items-center space-x-1 font-bold focus:outline-none"
                        >
                          <X className="w-4 h-4" />
                          <span className="text-[10px]">Reject</span>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* 2. CITIZEN COMPLAINTS TAB */}
        {activeTab === "complaints" && (
          <div className="bg-white border border-govBorder rounded-lg shadow-sm overflow-hidden">
            <div className="px-5 py-4 border-b border-govBorder bg-[#F8FAFC]">
              <h2 className="text-sm font-bold text-govPrimary">Citizen Grievance Cell Redressal</h2>
            </div>
            
            {complaints.length === 0 ? (
              <div className="p-8 text-center text-xs text-govTextSecondary">
                No citizen complaints registered.
              </div>
            ) : (
              <div className="divide-y divide-gray-100">
                {complaints.map((c) => (
                  <div key={c.id} className="p-4 hover:bg-gray-50 flex flex-col md:flex-row justify-between gap-4 text-xs">
                    <div className="flex-1 space-y-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-[10px] text-gray-500">{c.trackingNumber}</span>
                        <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded border ${
                          c.status === 'Resolved' ? 'bg-emerald-50 text-emerald-800 border-emerald-300' :
                          c.status === 'Action Scheduled' ? 'bg-blue-50 text-blue-800 border-blue-300' :
                          'bg-red-50 text-red-800 border-red-300'
                        }`}>
                          {c.status}
                        </span>
                        <span className="text-[9px] uppercase font-bold text-govSecondary bg-gray-100 px-1.5 py-0.5 rounded">
                          {c.category}
                        </span>
                      </div>

                      <div>
                        <span className="text-[10px] text-govTextSecondary block">Affected Project:</span>
                        <Link to={`/project/${c.projectId}`} className="text-govPrimary hover:underline font-bold text-sm flex items-center">
                          {c.projectName}
                          <ExternalLink className="w-3 h-3 ml-1" />
                        </Link>
                      </div>

                      <p className="text-govTextSecondary leading-relaxed bg-gray-50 p-2.5 rounded border border-gray-100">{c.description}</p>
                      
                      <div className="flex items-center space-x-4 text-[10px] text-govTextSecondary">
                        <span>Filed by: <strong className="text-govTextPrimary">{c.citizenName}</strong></span>
                        <span>Contact: <strong className="text-govTextPrimary">{c.citizenPhone}</strong></span>
                        <span>Date: <strong className="text-govTextPrimary">{c.dateFiled}</strong></span>
                      </div>
                    </div>

                    <div className="flex flex-col justify-between items-end shrink-0 w-full md:w-auto pt-3 md:pt-0 border-t md:border-t-0 border-gray-100">
                      {c.image && (
                        <img 
                          src={c.image} 
                          alt="Complaint attachment" 
                          className="w-24 h-16 object-cover rounded border border-govBorder mb-2"
                        />
                      )}
                      
                      {c.status !== 'Resolved' && (
                        <button
                          onClick={() => handleOpenComplaintAction(c.id)}
                          className="bg-govPrimary hover:bg-govSecondary text-white text-[10px] font-bold px-3 py-2 rounded transition focus:outline-none"
                        >
                          Take Action / Resolve
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* 3. RISK ANALYSIS TAB */}
        {activeTab === "risk" && (
          <div className="space-y-6">
            
            {/* Risk Explanation alert */}
            <div className="bg-red-50 border-l-4 border-govDanger p-4 rounded-md text-xs text-govDanger leading-relaxed">
              <strong>Automated Ledger Audit Risk Scanner:</strong> The system automatically evaluates physical completion milestones against budget spending matrices and complaints to isolate discrepancies. 
            </div>

            <div className="bg-white border border-govBorder rounded-lg shadow-sm overflow-hidden">
              <div className="px-5 py-4 border-b border-govBorder bg-[#F8FAFC]">
                <h2 className="text-sm font-bold text-govPrimary">Discrepancy Alerts & Red-Flags</h2>
              </div>

              {projectRisks.length === 0 ? (
                <div className="p-8 text-center text-xs text-govTextSecondary">
                  All projects verified clean. No anomalies detected.
                </div>
              ) : (
                <div className="divide-y divide-gray-100">
                  {projectRisks.map((risk, index) => (
                    <div key={index} className="p-4 hover:bg-gray-50 flex items-start space-x-3 text-xs">
                      <AlertOctagon className={`w-5 h-5 shrink-0 mt-0.5 ${
                        risk.severity === 'Critical' ? 'text-govDanger' : 'text-govWarning'
                      }`} />
                      <div className="space-y-1">
                        <div className="flex items-center space-x-2">
                          <span className={`text-[9px] font-bold px-2 py-0.5 rounded border uppercase ${
                            risk.severity === 'Critical' ? 'bg-red-100 text-red-800 border-red-300 animate-pulse' : 'bg-amber-100 text-amber-800 border-amber-300'
                          }`}>
                            {risk.severity} Risk
                          </span>
                          <span className="font-bold text-govSecondary">{risk.type}</span>
                        </div>
                        <Link to={`/project/${risk.projectId}`} className="font-bold text-govPrimary block hover:underline">
                          {risk.projectId} - {risk.projectName}
                        </Link>
                        <p className="text-govTextSecondary leading-relaxed">{risk.message}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* 4. SYSTEM LEDGER AUDIT TAB */}
        {activeTab === "audit" && (
          <div className="space-y-4">
            
            {/* Search filter for ledger */}
            <div className="bg-white border border-govBorder rounded-lg p-4 shadow-sm flex items-center space-x-4">
              <div className="relative flex-1">
                <input
                  type="text"
                  placeholder="Filter ledger by Project Name, ID, or Tx Hash..."
                  value={auditQuery}
                  onChange={(e) => setAuditQuery(e.target.value)}
                  className="w-full bg-govBackground border border-govBorder rounded p-2 pl-8 text-xs font-semibold text-govTextPrimary focus:outline-none"
                />
                <Search className="w-4 h-4 text-govTextSecondary absolute left-2.5 top-2.5" />
              </div>
            </div>

            <div className="bg-white border border-govBorder rounded-lg shadow-sm overflow-hidden">
              <div className="px-5 py-4 border-b border-govBorder bg-[#F8FAFC] flex justify-between items-center">
                <h2 className="text-sm font-bold text-govPrimary">Permissioned Ledger Transaction Logs</h2>
                <div className="flex items-center space-x-1.5 text-[10px] text-govTextSecondary font-bold">
                  <span className="w-2 h-2 rounded-full bg-govSuccess inline-block"></span>
                  <span>Ledger Height: #{allAuditLogs[0]?.blockNumber || '108510'}</span>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="bg-govBackground border-b border-govBorder text-govTextSecondary font-bold text-[10px] uppercase">
                      <th className="p-4">Block Height</th>
                      <th className="p-4">Project Link</th>
                      <th className="p-4">Transaction / Action Event</th>
                      <th className="p-4">Cryptographic Sign Hash</th>
                      <th className="p-4">Date Logged</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 font-mono text-[11px]">
                    {filteredAudits.length === 0 ? (
                      <tr>
                        <td colSpan="5" className="p-8 text-center text-xs text-govTextSecondary font-sans">
                          No audit entries found matching search filter.
                        </td>
                      </tr>
                    ) : (
                      filteredAudits.map((log, index) => (
                        <tr key={index} className="hover:bg-gray-50 transition">
                          <td className="p-4 text-govPrimary font-bold">
                            #{log.blockNumber || '108510'}
                          </td>
                          <td className="p-4 font-sans font-semibold max-w-xs truncate">
                            <Link to={`/project/${log.projectId}`} className="text-govSecondary hover:text-govPrimary hover:underline block">
                              {log.projectId}
                            </Link>
                            <span className="text-[10px] text-gray-500 block truncate">{log.projectName}</span>
                          </td>
                          <td className="p-4 font-sans">
                            <strong className="text-govTextPrimary">{log.title}</strong>
                            <p className="text-[10px] text-govTextSecondary leading-relaxed font-sans">{log.description}</p>
                          </td>
                          <td className="p-4 text-emerald-700 font-bold font-mono">
                            {log.txHash || '0x4e8b28...'}
                          </td>
                          <td className="p-4 font-sans text-govTextSecondary">
                            {log.date}
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

      </div>

      {/* RESOLVE COMPLAINT ACTION MODAL */}
      {showComplaintModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl border border-govBorder max-w-md w-full overflow-hidden animate-fade-in">
            <div className="bg-govPrimary text-white px-5 py-3.5 flex justify-between items-center">
              <strong className="text-sm font-bold">Update Grievance Status</strong>
              <button onClick={() => setShowComplaintModal(false)} className="text-white hover:text-gray-300 focus:outline-none">✕</button>
            </div>
            
            <form onSubmit={handleComplaintActionConfirm} className="p-5 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-bold text-govTextSecondary uppercase mb-1">Set Resolution Level</label>
                  <select
                    value={complaintStatus}
                    onChange={(e) => setComplaintStatus(e.target.value)}
                    className="w-full bg-govBackground border border-govBorder rounded p-2 text-xs font-semibold focus:outline-none"
                  >
                    <option value="Reviewed">Reviewed & Noted</option>
                    <option value="Action Scheduled">Schedule Field Inspection</option>
                    <option value="Resolved">Resolved / Closed</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-govTextSecondary uppercase mb-1">Auditor comments & updates</label>
                <textarea 
                  required
                  rows="4"
                  placeholder="State the findings and schedule action..."
                  value={complaintLog}
                  onChange={(e) => setComplaintLog(e.target.value)}
                  className="w-full bg-govBackground border border-govBorder rounded p-2 text-xs font-semibold focus:outline-none"
                />
              </div>

              <div className="flex justify-end space-x-3 pt-2">
                <button 
                  type="button" 
                  onClick={() => setShowComplaintModal(false)}
                  className="px-4 py-2 border border-gray-300 rounded text-xs font-semibold text-govTextPrimary hover:bg-gray-50 focus:outline-none"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="px-4 py-2 bg-govPrimary hover:bg-govSecondary text-white rounded text-xs font-semibold focus:outline-none"
                >
                  Register Update
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* REJECT REQUEST MODAL */}
      {showRejectModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl border border-govBorder max-w-sm w-full overflow-hidden animate-fade-in">
            <div className="bg-govPrimary text-white px-5 py-3.5 flex justify-between items-center">
              <strong className="text-sm font-bold">Reject Disbursal Request</strong>
              <button onClick={() => setShowRejectModal(false)} className="text-white hover:text-gray-300 focus:outline-none">✕</button>
            </div>
            
            <form onSubmit={handleRejectConfirm} className="p-5 space-y-4">
              <div>
                <label className="block text-[10px] font-bold text-govTextSecondary uppercase mb-1">State Reason for Rejection</label>
                <textarea 
                  required
                  rows="3"
                  placeholder="e.g. Budget ceiling hit, or missing geo-tagged photo validation..."
                  value={rejectReason}
                  onChange={(e) => setRejectReason(e.target.value)}
                  className="w-full bg-govBackground border border-govBorder rounded p-2 text-xs font-semibold focus:outline-none"
                />
              </div>

              <div className="flex justify-end space-x-3 pt-2">
                <button 
                  type="button" 
                  onClick={() => setShowRejectModal(false)}
                  className="px-4 py-2 border border-gray-300 rounded text-xs font-semibold text-govTextPrimary hover:bg-gray-50 focus:outline-none"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="px-4 py-2 bg-govDanger hover:bg-[#a61f1f] text-white rounded text-xs font-semibold focus:outline-none"
                >
                  Confirm Reject
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
