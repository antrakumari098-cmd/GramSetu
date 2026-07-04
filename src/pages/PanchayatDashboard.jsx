import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Building, 
  PlusCircle, 
  IndianRupee, 
  TrendingUp, 
  FileText, 
  Upload, 
  ShieldCheck, 
  RefreshCw,
  Camera,
  AlertTriangle,
  FolderOpen,
  ArrowUpRight
} from 'lucide-react';

export default function PanchayatDashboard() {
  const { 
    projects, 
    addProject, 
    updateProjectProgress, 
    requestProjectFunds, 
    verifyProjectOnBlockchain,
    notifications
  } = useApp();

  // Local state for Modals
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showUpdateModal, setShowUpdateModal] = useState(false);
  const [showFundsModal, setShowFundsModal] = useState(false);

  // Active Project for operations
  const [selectedProjectId, setSelectedProjectId] = useState(null);

  // Form Fields
  const [newProject, setNewProject] = useState({
    projectName: "",
    department: "Drinking Water and Sanitation",
    village: "Rampur",
    district: "Patna",
    state: "Bihar",
    budget: "",
    latitude: "25.6000",
    longitude: "85.1200",
    officer: "Rajesh Kumar (Panchayat Secretary)"
  });

  const [progressUpdate, setProgressUpdate] = useState({
    percentage: 0,
    status: "In Progress",
    description: "",
    photoUrl: "https://images.unsplash.com/photo-1541535650810-10d26f5c2ab3?auto=format&fit=crop&w=600&q=80", // Default construction mockup
    lat: "25.6026",
    lng: "85.1376"
  });

  const [fundsRequest, setFundsRequest] = useState({
    amount: ""
  });

  // Local Spinner State for Blockchain Verification
  const [verifyingProjId, setVerifyingProjId] = useState(null);

  // Filter project list to only show projects belonging to officer's villages (e.g. Rampur, Shampur)
  // For demonstration, let's show all projects but mark them clearly
  const localProjects = projects;

  const handleCreateSubmit = (e) => {
    e.preventDefault();
    if (!newProject.projectName || !newProject.budget) return;
    
    addProject(newProject);
    setNewProject({
      projectName: "",
      department: "Drinking Water and Sanitation",
      village: "Rampur",
      district: "Patna",
      state: "Bihar",
      budget: "",
      latitude: "25.6000",
      longitude: "85.1200",
      officer: "Rajesh Kumar (Panchayat Secretary)"
    });
    setShowCreateModal(false);
  };

  const handleUpdateSubmit = (e) => {
    e.preventDefault();
    if (!selectedProjectId) return;

    updateProjectProgress(
      selectedProjectId,
      Number(progressUpdate.percentage),
      progressUpdate.status,
      progressUpdate.description,
      progressUpdate.photoUrl,
      progressUpdate.lat,
      progressUpdate.lng
    );

    setProgressUpdate({
      percentage: 0,
      status: "In Progress",
      description: "",
      photoUrl: "https://images.unsplash.com/photo-1541535650810-10d26f5c2ab3?auto=format&fit=crop&w=600&q=80",
      lat: "25.6026",
      lng: "85.1376"
    });
    setShowUpdateModal(false);
  };

  const handleFundsSubmit = (e) => {
    e.preventDefault();
    if (!selectedProjectId || !fundsRequest.amount) return;

    requestProjectFunds(selectedProjectId, fundsRequest.amount);
    setFundsRequest({ amount: "" });
    setShowFundsModal(false);
  };

  const handleLedgerVerification = (projId) => {
    setVerifyingProjId(projId);
    verifyProjectOnBlockchain(projId, () => {
      setVerifyingProjId(null);
    });
  };

  // Calculate Metrics
  const activeCount = localProjects.length;
  const totalFundsReleased = localProjects.reduce((sum, p) => sum + p.fundReleased, 0);
  const totalSpent = localProjects.reduce((sum, p) => sum + p.fundUsed, 0);

  // Pending approval tasks count
  const pendingRequests = notifications.filter(n => n.role === 'panchayat' && !n.read).length;

  return (
    <div className="flex-1 flex flex-col space-y-6">
      
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:justify-between md:items-center border-b border-govBorder pb-4 space-y-3 md:space-y-0">
        <div>
          <h1 className="text-xl md:text-2xl font-black text-govPrimary flex items-center">
            <Building className="w-6 h-6 text-govAccent mr-2" />
            Panchayat Officer Dashboard
          </h1>
          <p className="text-xs text-govTextSecondary">
            Manage scheme milestones, upload geo-tagged images, request district fund disbursements, and sync ledger blocks.
          </p>
        </div>
        
        <button
          onClick={() => setShowCreateModal(true)}
          className="bg-govPrimary hover:bg-govSecondary text-white text-xs font-bold px-4 py-2.5 rounded-md transition shadow-md flex items-center space-x-2 focus:outline-none"
        >
          <PlusCircle className="w-4 h-4 text-govAccent" />
          <span>Register New Project</span>
        </button>
      </div>

      {/* STATISTICS CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white border border-govBorder rounded-lg p-5 shadow-sm flex items-center space-x-4">
          <div className="p-3 bg-govPrimary/10 rounded-md">
            <FolderOpen className="w-6 h-6 text-govPrimary" />
          </div>
          <div>
            <span className="text-2xl font-black text-govPrimary block">{activeCount}</span>
            <span className="text-[10px] font-bold text-govTextSecondary uppercase">Assigned Projects</span>
          </div>
        </div>

        <div className="bg-white border border-govBorder rounded-lg p-5 shadow-sm flex items-center space-x-4">
          <div className="p-3 bg-govPrimary/10 rounded-md">
            <IndianRupee className="w-6 h-6 text-govPrimary" />
          </div>
          <div>
            <span className="text-2xl font-black text-govPrimary block">₹{(totalFundsReleased/100000).toFixed(1)}L</span>
            <span className="text-[10px] font-bold text-govTextSecondary uppercase">Funds Received</span>
          </div>
        </div>

        <div className="bg-white border border-govBorder rounded-lg p-5 shadow-sm flex items-center space-x-4">
          <div className="p-3 bg-emerald-50 rounded-md">
            <TrendingUp className="w-6 h-6 text-govSuccess" />
          </div>
          <div>
            <span className="text-2xl font-black text-govSuccess block">₹{(totalSpent/100000).toFixed(1)}L</span>
            <span className="text-[10px] font-bold text-govTextSecondary uppercase">Funds Spent</span>
          </div>
        </div>

        <div className="bg-white border border-govBorder rounded-lg p-5 shadow-sm flex items-center space-x-4">
          <div className="p-3 bg-amber-50 rounded-md">
            <AlertTriangle className="w-6 h-6 text-govWarning" />
          </div>
          <div>
            <span className="text-2xl font-black text-govWarning block">{pendingRequests}</span>
            <span className="text-[10px] font-bold text-govTextSecondary uppercase">Pending Alerts</span>
          </div>
        </div>
      </div>

      {/* DETAILED PROJECTS LIST TABLE */}
      <div className="bg-white border border-govBorder rounded-lg shadow-sm overflow-hidden">
        <div className="px-5 py-4 border-b border-govBorder bg-[#F8FAFC]">
          <h2 className="text-sm font-bold text-govPrimary">Development Works Ledger Management</h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-govBackground border-b border-govBorder text-govTextSecondary font-bold text-[10px] uppercase">
                <th className="p-4">Project ID & Title</th>
                <th className="p-4">Location</th>
                <th className="p-4 text-center">Status / Progress</th>
                <th className="p-4">Sanctioned Budget</th>
                <th className="p-4">Disbursed / Used</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {localProjects.map((p) => (
                <tr key={p.id} className="hover:bg-gray-50 transition">
                  {/* ID & Title */}
                  <td className="p-4 max-w-xs">
                    <span className="font-mono text-[10px] text-gray-500 block mb-0.5">{p.id}</span>
                    <strong className="text-govPrimary font-bold block truncate" title={p.projectName}>
                      {p.projectName}
                    </strong>
                    <span className="text-[9px] uppercase font-bold text-govSecondary">{p.department}</span>
                  </td>

                  {/* Location */}
                  <td className="p-4">
                    <span className="font-semibold text-govTextPrimary">{p.village}</span>
                    <span className="block text-[10px] text-govTextSecondary">{p.district}, {p.state}</span>
                  </td>

                  {/* Completion status */}
                  <td className="p-4">
                    <div className="flex flex-col items-center">
                      <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold border mb-1.5 ${
                        p.status === 'Audited' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' :
                        p.status === 'Completed' ? 'bg-blue-50 text-blue-700 border-blue-200' :
                        'bg-amber-50 text-amber-700 border-amber-200'
                      }`}>
                        {p.status}
                      </span>
                      <div className="w-24 bg-gray-200 rounded-full h-1.5">
                        <div 
                          className="bg-govPrimary h-1.5 rounded-full" 
                          style={{ width: `${p.completionPercentage}%` }}
                        ></div>
                      </div>
                      <span className="text-[9px] font-bold text-govTextSecondary mt-0.5">{p.completionPercentage}%</span>
                    </div>
                  </td>

                  {/* Budget */}
                  <td className="p-4 font-bold text-govTextPrimary">
                    ₹{p.budget.toLocaleString()}
                  </td>

                  {/* Disbursed & Spent */}
                  <td className="p-4 space-y-0.5">
                    <div className="text-[10px] text-govTextSecondary font-medium">
                      Released: <strong className="text-govTextPrimary font-bold">₹{p.fundReleased.toLocaleString()}</strong>
                    </div>
                    <div className="text-[10px] text-govTextSecondary font-medium">
                      Spent: <strong className="text-govTextPrimary font-bold">₹{p.fundUsed.toLocaleString()}</strong>
                    </div>
                  </td>

                  {/* Actions buttons */}
                  <td className="p-4 text-right space-y-1">
                    <div className="flex flex-col md:flex-row justify-end gap-1.5">
                      <button
                        onClick={() => {
                          setSelectedProjectId(p.id);
                          setProgressUpdate(prev => ({ ...prev, percentage: p.completionPercentage }));
                          setShowUpdateModal(true);
                        }}
                        className="bg-govPrimary hover:bg-govSecondary text-white text-[10px] font-bold px-2 py-1.5 rounded transition focus:outline-none"
                      >
                        Log Progress
                      </button>
                      
                      <button
                        onClick={() => {
                          setSelectedProjectId(p.id);
                          setShowFundsModal(true);
                        }}
                        className="bg-white border border-govPrimary text-govPrimary hover:bg-gray-50 text-[10px] font-bold px-2 py-1.5 rounded transition focus:outline-none"
                      >
                        Request Fund
                      </button>
                      
                      <button
                        onClick={() => handleLedgerVerification(p.id)}
                        disabled={verifyingProjId === p.id}
                        className="bg-amber-50 border border-amber-300 text-amber-800 hover:bg-amber-100 text-[10px] font-bold px-2 py-1.5 rounded transition flex items-center justify-center space-x-1 focus:outline-none disabled:bg-gray-100"
                      >
                        {verifyingProjId === p.id ? (
                          <RefreshCw className="w-3 h-3 animate-spin text-amber-600" />
                        ) : (
                          <ShieldCheck className="w-3.5 h-3.5 text-amber-600" />
                        )}
                        <span>Sync Block</span>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* CREATE NEW PROJECT MODAL */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl border border-govBorder max-w-lg w-full overflow-hidden animate-fade-in">
            <div className="bg-govPrimary text-white px-5 py-3.5 flex justify-between items-center">
              <strong className="text-sm font-bold">Register Development Scheme</strong>
              <button onClick={() => setShowCreateModal(false)} className="text-white hover:text-gray-300 focus:outline-none">✕</button>
            </div>
            
            <form onSubmit={handleCreateSubmit} className="p-5 space-y-4">
              <div>
                <label className="block text-[10px] font-bold text-govTextSecondary uppercase mb-1">Project Name (Bilingual / English)</label>
                <input 
                  type="text"
                  required
                  placeholder="e.g. Swachh Bharat Community Toilet block"
                  value={newProject.projectName}
                  onChange={(e) => setNewProject({...newProject, projectName: e.target.value})}
                  className="w-full bg-govBackground border border-govBorder rounded p-2 text-xs font-semibold focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-bold text-govTextSecondary uppercase mb-1">Department</label>
                  <select 
                    value={newProject.department}
                    onChange={(e) => setNewProject({...newProject, department: e.target.value})}
                    className="w-full bg-govBackground border border-govBorder rounded p-2 text-xs font-semibold focus:outline-none"
                  >
                    <option value="Drinking Water and Sanitation">Drinking Water</option>
                    <option value="Rural Development">Rural Development</option>
                    <option value="School Education and Literacy">Education</option>
                    <option value="Health and Family Welfare">Health & Family Welfare</option>
                    <option value="Panchayati Raj">Panchayati Raj</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-govTextSecondary uppercase mb-1">Sanctioned Budget (₹)</label>
                  <input 
                    type="number"
                    required
                    placeholder="e.g. 1500000"
                    value={newProject.budget}
                    onChange={(e) => setNewProject({...newProject, budget: e.target.value})}
                    className="w-full bg-govBackground border border-govBorder rounded p-2 text-xs font-semibold focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-[10px] font-bold text-govTextSecondary uppercase mb-1">Village</label>
                  <select
                    value={newProject.village}
                    onChange={(e) => setNewProject({...newProject, village: e.target.value})}
                    className="w-full bg-govBackground border border-govBorder rounded p-2 text-xs font-semibold focus:outline-none"
                  >
                    <option value="Rampur">Rampur</option>
                    <option value="Shampur">Shampur</option>
                    <option value="Bhimpur">Bhimpur</option>
                    <option value="Gopalpur">Gopalpur</option>
                    <option value="Kishanpur">Kishanpur</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-govTextSecondary uppercase mb-1">District</label>
                  <input 
                    type="text"
                    disabled
                    value={newProject.district}
                    className="w-full bg-gray-100 border border-govBorder rounded p-2 text-xs font-semibold text-gray-500"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-govTextSecondary uppercase mb-1">State</label>
                  <input 
                    type="text"
                    disabled
                    value={newProject.state}
                    className="w-full bg-gray-100 border border-govBorder rounded p-2 text-xs font-semibold text-gray-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-bold text-govTextSecondary uppercase mb-1">GPS Latitude</label>
                  <input 
                    type="text"
                    value={newProject.latitude}
                    onChange={(e) => setNewProject({...newProject, latitude: e.target.value})}
                    className="w-full bg-govBackground border border-govBorder rounded p-2 text-xs font-semibold focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-govTextSecondary uppercase mb-1">GPS Longitude</label>
                  <input 
                    type="text"
                    value={newProject.longitude}
                    onChange={(e) => setNewProject({...newProject, longitude: e.target.value})}
                    className="w-full bg-govBackground border border-govBorder rounded p-2 text-xs font-semibold focus:outline-none"
                  />
                </div>
              </div>

              <div className="bg-amber-50 border border-amber-200 rounded p-3 text-[11px] text-amber-800 flex items-start space-x-2">
                <ShieldCheck className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <span>
                  <strong>Blockchain Registration Notice:</strong> Registration generates an initial cryptographic transaction and maps the scheme budget onto the ledger permanently. This action is auditable.
                </span>
              </div>

              <div className="flex justify-end space-x-3 pt-2">
                <button 
                  type="button" 
                  onClick={() => setShowCreateModal(false)}
                  className="px-4 py-2 border border-gray-300 rounded text-xs font-semibold text-govTextPrimary hover:bg-gray-50 focus:outline-none"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="px-4 py-2 bg-govPrimary hover:bg-govSecondary text-white rounded text-xs font-semibold focus:outline-none"
                >
                  Confirm & Mine Block
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* UPDATE PROGRESS MODAL */}
      {showUpdateModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl border border-govBorder max-w-lg w-full overflow-hidden animate-fade-in">
            <div className="bg-govPrimary text-white px-5 py-3.5 flex justify-between items-center">
              <strong className="text-sm font-bold">Log Project Milestone & Geo-Tag</strong>
              <button onClick={() => setShowUpdateModal(false)} className="text-white hover:text-gray-300 focus:outline-none">✕</button>
            </div>
            
            <form onSubmit={handleUpdateSubmit} className="p-5 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-bold text-govTextSecondary uppercase mb-1">Physical Completion (%)</label>
                  <input 
                    type="number"
                    required
                    min="0"
                    max="100"
                    value={progressUpdate.percentage}
                    onChange={(e) => setProgressUpdate({...progressUpdate, percentage: e.target.value})}
                    className="w-full bg-govBackground border border-govBorder rounded p-2 text-xs font-semibold focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-govTextSecondary uppercase mb-1">State Transition</label>
                  <select
                    value={progressUpdate.status}
                    onChange={(e) => setProgressUpdate({...progressUpdate, status: e.target.value})}
                    className="w-full bg-govBackground border border-govBorder rounded p-2 text-xs font-semibold focus:outline-none"
                  >
                    <option value="In Progress">In Progress</option>
                    <option value="Completed">Completed (Pending Audit)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-govTextSecondary uppercase mb-1">Progress description / Activity report</label>
                <textarea 
                  required
                  rows="3"
                  placeholder="Describe the milestone (e.g. Plastering complete, roofing layout placed)..."
                  value={progressUpdate.description}
                  onChange={(e) => setProgressUpdate({...progressUpdate, description: e.target.value})}
                  className="w-full bg-govBackground border border-govBorder rounded p-2 text-xs font-semibold focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-govTextSecondary uppercase mb-1">Geo-Tagged Site Photo URL (Mock upload)</label>
                <input 
                  type="text"
                  placeholder="Enter online image address"
                  value={progressUpdate.photoUrl}
                  onChange={(e) => setProgressUpdate({...progressUpdate, photoUrl: e.target.value})}
                  className="w-full bg-govBackground border border-govBorder rounded p-2 text-xs font-semibold focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-bold text-govTextSecondary uppercase mb-1">GPS Metadata Latitude</label>
                  <input 
                    type="text"
                    value={progressUpdate.lat}
                    onChange={(e) => setProgressUpdate({...progressUpdate, lat: e.target.value})}
                    className="w-full bg-govBackground border border-govBorder rounded p-2 text-xs font-semibold focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-govTextSecondary uppercase mb-1">GPS Metadata Longitude</label>
                  <input 
                    type="text"
                    value={progressUpdate.lng}
                    onChange={(e) => setProgressUpdate({...progressUpdate, lng: e.target.value})}
                    className="w-full bg-govBackground border border-govBorder rounded p-2 text-xs font-semibold focus:outline-none"
                  />
                </div>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded p-3 text-[11px] text-blue-800 flex items-start space-x-2">
                <Camera className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                <span>
                  <strong>Geo-Tagging Protocol:</strong> Submitting this form appends a verified site photo embedded with GPS location indicators and timestamp onto the public ledger.
                </span>
              </div>

              <div className="flex justify-end space-x-3 pt-2">
                <button 
                  type="button" 
                  onClick={() => setShowUpdateModal(false)}
                  className="px-4 py-2 border border-gray-300 rounded text-xs font-semibold text-govTextPrimary hover:bg-gray-50 focus:outline-none"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="px-4 py-2 bg-govPrimary hover:bg-govSecondary text-white rounded text-xs font-semibold focus:outline-none"
                >
                  Upload & Register Progress
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* REQUEST FUNDS MODAL */}
      {showFundsModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl border border-govBorder max-w-sm w-full overflow-hidden animate-fade-in">
            <div className="bg-govPrimary text-white px-5 py-3.5 flex justify-between items-center">
              <strong className="text-sm font-bold">Request Fund release</strong>
              <button onClick={() => setShowFundsModal(false)} className="text-white hover:text-gray-300 focus:outline-none">✕</button>
            </div>
            
            <form onSubmit={handleFundsSubmit} className="p-5 space-y-4">
              <div>
                <label className="block text-[10px] font-bold text-govTextSecondary uppercase mb-1">Fund Amount to Request (₹)</label>
                <input 
                  type="number"
                  required
                  placeholder="e.g. 500000"
                  value={fundsRequest.amount}
                  onChange={(e) => setFundsRequest({ amount: e.target.value })}
                  className="w-full bg-govBackground border border-govBorder rounded p-2 text-xs font-semibold focus:outline-none"
                />
              </div>

              <div className="bg-amber-50 border border-amber-200 rounded p-3 text-[11px] text-amber-800 flex items-start space-x-2">
                <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <span>
                  <strong>Approval flow:</strong> Funds are not disbursed immediately. This logs a pending request under the District Officer's console for validation and signature sign-off.
                </span>
              </div>

              <div className="flex justify-end space-x-3 pt-2">
                <button 
                  type="button" 
                  onClick={() => setShowFundsModal(false)}
                  className="px-4 py-2 border border-gray-300 rounded text-xs font-semibold text-govTextPrimary hover:bg-gray-50 focus:outline-none"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="px-4 py-2 bg-govPrimary hover:bg-govSecondary text-white rounded text-xs font-semibold focus:outline-none"
                >
                  File Request
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
