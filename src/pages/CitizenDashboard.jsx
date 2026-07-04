import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Search, 
  Filter, 
  MapPin, 
  IndianRupee, 
  ShieldCheck, 
  Camera, 
  Clock, 
  AlertTriangle, 
  Eye,
  FileText,
  X,
  Layers,
  ArrowRight
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function CitizenDashboard() {
  const { projects } = useApp();
  const navigate = useNavigate();

  // Filter States
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedVillage, setSelectedVillage] = useState("All");
  const [selectedDept, setSelectedDept] = useState("All");
  const [selectedStatus, setSelectedStatus] = useState("All");

  // Selected Project for Timeline Drawer preview
  const [activeProjectTimeline, setActiveProjectTimeline] = useState(null);

  // Extract metadata lists dynamically
  const uniqueVillages = ["All", ...new Set(projects.map(p => p.village))];
  const uniqueDepts = ["All", ...new Set(projects.map(p => p.department))];

  // Filtering Logic
  const filteredProjects = projects.filter((proj) => {
    const matchesSearch = proj.projectName.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          proj.id.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesVillage = selectedVillage === "All" || proj.village === selectedVillage;
    const matchesDept = selectedDept === "All" || proj.department === selectedDept;
    const matchesStatus = selectedStatus === "All" || proj.status === selectedStatus;

    return matchesSearch && matchesVillage && matchesDept && matchesStatus;
  });

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Audited':
        return 'bg-emerald-100 text-emerald-800 border-emerald-300';
      case 'Completed':
        return 'bg-blue-100 text-blue-800 border-blue-300';
      case 'In Progress':
        return 'bg-amber-100 text-amber-800 border-amber-300';
      case 'Approved':
      default:
        return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  const handleReportComplaint = (proj) => {
    navigate('/complaints', { state: { prefilledProjectId: proj.id, prefilledProjectName: proj.projectName } });
  };

  return (
    <div className="flex-1 flex flex-col relative">
      
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:justify-between md:items-center border-b border-govBorder pb-4 mb-6 space-y-2 md:space-y-0">
        <div>
          <h1 className="text-xl md:text-2xl font-black text-govPrimary flex items-center">
            <Layers className="w-5 h-5 text-govAccent mr-2" />
            Citizen Project Registry
          </h1>
          <p className="text-xs text-govTextSecondary">
            Public real-time database of development works, funds released, and audit outcomes.
          </p>
        </div>
      </div>

      {/* SEARCH AND FILTERS PANEL */}
      <div className="bg-white border border-govBorder rounded-lg p-4 shadow-sm mb-6 grid grid-cols-1 md:grid-cols-4 gap-4">
        {/* Search */}
        <div className="relative">
          <label className="block text-[10px] font-bold text-govTextSecondary uppercase mb-1">Search Project Name / ID</label>
          <div className="relative">
            <input
              type="text"
              placeholder="e.g. Water tank, Road"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-govBackground border border-govBorder rounded p-2 pl-8 text-xs font-semibold text-govTextPrimary focus:outline-none"
            />
            <Search className="w-4 h-4 text-govTextSecondary absolute left-2.5 top-2.5" />
          </div>
        </div>

        {/* Village Filter */}
        <div>
          <label className="block text-[10px] font-bold text-govTextSecondary uppercase mb-1">Gram Panchayat / Village</label>
          <select
            value={selectedVillage}
            onChange={(e) => setSelectedVillage(e.target.value)}
            className="w-full bg-govBackground border border-govBorder rounded p-2 text-xs font-semibold text-govTextPrimary focus:outline-none"
          >
            {uniqueVillages.map((v, i) => (
              <option key={i} value={v}>{v === 'All' ? 'All Villages' : v}</option>
            ))}
          </select>
        </div>

        {/* Department Filter */}
        <div>
          <label className="block text-[10px] font-bold text-govTextSecondary uppercase mb-1">Department</label>
          <select
            value={selectedDept}
            onChange={(e) => setSelectedDept(e.target.value)}
            className="w-full bg-govBackground border border-govBorder rounded p-2 text-xs font-semibold text-govTextPrimary focus:outline-none"
          >
            {uniqueDepts.map((d, i) => (
              <option key={i} value={d}>{d === 'All' ? 'All Departments' : d}</option>
            ))}
          </select>
        </div>

        {/* Status Filter */}
        <div>
          <label className="block text-[10px] font-bold text-govTextSecondary uppercase mb-1">Status</label>
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="w-full bg-govBackground border border-govBorder rounded p-2 text-xs font-semibold text-govTextPrimary focus:outline-none"
          >
            <option value="All">All Statuses</option>
            <option value="Approved">Approved / Registered</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
            <option value="Audited">Audited (Approved)</option>
          </select>
        </div>
      </div>

      {/* FILTER RESULTS SUMMARY */}
      <div className="flex justify-between items-center text-xs text-govTextSecondary font-medium mb-4">
        <span>Found <strong>{filteredProjects.length}</strong> matching projects</span>
        {(searchQuery || selectedVillage !== 'All' || selectedDept !== 'All' || selectedStatus !== 'All') && (
          <button 
            onClick={() => {
              setSearchQuery("");
              setSelectedVillage("All");
              setSelectedDept("All");
              setSelectedStatus("All");
            }}
            className="text-govPrimary hover:underline text-[11px] font-semibold flex items-center"
          >
            Reset Filters
          </button>
        )}
      </div>

      {/* PROJECTS GRID */}
      {filteredProjects.length === 0 ? (
        <div className="bg-white border border-govBorder rounded-lg p-12 text-center shadow-sm">
          <AlertTriangle className="w-12 h-12 text-govWarning mx-auto mb-3" />
          <h2 className="text-base font-bold text-govPrimary mb-1">No Projects Found</h2>
          <p className="text-xs text-govTextSecondary max-w-sm mx-auto">
            Try adjusting your search criteria, clearing search keywords, or selecting 'All Villages'.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((p) => (
            <div 
              key={p.id} 
              className="bg-white border border-govBorder rounded-lg p-5 shadow-sm card-lift flex flex-col justify-between"
            >
              {/* Card top badges */}
              <div className="flex justify-between items-start mb-3">
                <span className="text-[10px] font-mono text-govTextSecondary bg-gray-100 px-1.5 py-0.5 rounded border border-gray-200">
                  {p.id}
                </span>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${getStatusBadge(p.status)}`}>
                  {p.status}
                </span>
              </div>

              {/* Title & Department */}
              <div className="mb-4">
                <h3 className="text-sm font-bold text-govPrimary mb-1 leading-snug line-clamp-2 min-h-[40px]">
                  {p.projectName}
                </h3>
                <span className="text-[10px] font-bold text-govSecondary uppercase tracking-wider block">
                  {p.department}
                </span>
              </div>

              {/* Attributes (Village, Officer) */}
              <div className="space-y-1.5 border-t border-gray-100 pt-3 mb-4 text-xs">
                <div className="flex justify-between items-center text-govTextSecondary">
                  <span className="flex items-center">
                    <MapPin className="w-3.5 h-3.5 mr-1 text-govSecondary" />
                    Village:
                  </span>
                  <strong className="text-govTextPrimary">{p.village} ({p.district})</strong>
                </div>
                <div className="flex justify-between items-center text-govTextSecondary">
                  <span>Officer-in-charge:</span>
                  <span className="text-govTextPrimary font-medium truncate max-w-[120px]" title={p.officer}>{p.officer.split(' ')[0]} {p.officer.split(' ')[1] || ''}</span>
                </div>
              </div>

              {/* Financial Progress Indicators */}
              <div className="bg-govBackground p-3 rounded-lg border border-govBorder mb-4 space-y-2">
                <div className="grid grid-cols-2 gap-2 text-[10px] text-govTextSecondary font-medium">
                  <div>
                    <span>Released funds:</span>
                    <span className="text-govTextPrimary font-bold flex items-center mt-0.5">
                      <IndianRupee className="w-3 h-3" />
                      {p.fundReleased.toLocaleString()}
                    </span>
                  </div>
                  <div>
                    <span>Spent funds:</span>
                    <span className="text-govTextPrimary font-bold flex items-center mt-0.5">
                      <IndianRupee className="w-3 h-3" />
                      {p.fundUsed.toLocaleString()}
                    </span>
                  </div>
                </div>

                {/* Progress bar */}
                <div>
                  <div className="flex justify-between text-[9px] font-bold text-govTextSecondary mb-1">
                    <span>Physical completion</span>
                    <span>{p.completionPercentage}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-1.5">
                    <div 
                      className="bg-govPrimary h-1.5 rounded-full transition-all duration-500" 
                      style={{ width: `${p.completionPercentage}%` }}
                    ></div>
                  </div>
                </div>
              </div>

              {/* Cryptographic Badges */}
              <div className="flex flex-wrap gap-2 mb-4">
                <div className="inline-flex items-center space-x-1 bg-amber-50 text-amber-700 border border-amber-200 text-[9px] font-bold px-1.5 py-0.5 rounded shadow-sm">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Blockchain Crypt-hash</span>
                </div>
                {p.geoTaggedImages.length > 0 && (
                  <div className="inline-flex items-center space-x-1 bg-blue-50 text-blue-700 border border-blue-200 text-[9px] font-bold px-1.5 py-0.5 rounded shadow-sm">
                    <Camera className="w-3.5 h-3.5" />
                    <span>Geo-tag Photos ({p.geoTaggedImages.length})</span>
                  </div>
                )}
              </div>

              {/* Action buttons */}
              <div className="grid grid-cols-2 gap-2.5 border-t border-gray-100 pt-3 text-xs">
                <button
                  onClick={() => navigate(`/project/${p.id}`)}
                  className="bg-govPrimary hover:bg-govSecondary text-white font-bold p-2.5 rounded transition text-center flex items-center justify-center space-x-1.5 focus:outline-none"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>Details & Hash</span>
                </button>
                
                <button
                  onClick={() => handleReportComplaint(p)}
                  className="bg-white hover:bg-red-50 text-govDanger border border-govDanger font-bold p-2.5 rounded transition text-center flex items-center justify-center space-x-1.5 focus:outline-none"
                >
                  <AlertTriangle className="w-3.5 h-3.5" />
                  <span>Report Issue</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
