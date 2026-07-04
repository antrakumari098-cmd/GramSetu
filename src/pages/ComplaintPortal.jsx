import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { 
  FileText, 
  Search, 
  AlertTriangle, 
  Send, 
  Camera, 
  CheckCircle,
  HelpCircle,
  ListFilter,
  User,
  ShieldCheck,
  ChevronDown
} from 'lucide-react';

export default function ComplaintPortal() {
  const { projects, complaints, fileComplaint } = useApp();
  const location = useLocation();

  // Search Grievance Tracker state
  const [trackQuery, setTrackQuery] = useState("");
  const [trackedComplaint, setTrackedComplaint] = useState(null);
  const [searchAttempted, setSearchAttempted] = useState(false);

  // New Complaint Form Fields
  const [formData, setFormData] = useState({
    citizenName: "",
    citizenPhone: "",
    projectId: "",
    category: "Financial Discrepancy",
    description: "",
    image: "https://images.unsplash.com/photo-1584467541268-b040f83be3fd?auto=format&fit=crop&w=600&q=80" // Default leak mock
  });

  const [createdTrackingNo, setCreatedTrackingNo] = useState("");

  // Prefill state from citizen dashboard redirect
  useEffect(() => {
    if (location.state?.prefilledProjectId) {
      setFormData((prev) => ({
        ...prev,
        projectId: location.state.prefilledProjectId
      }));
    }
  }, [location]);

  const handleTrackSubmit = (e) => {
    e.preventDefault();
    setSearchAttempted(true);
    const found = complaints.find(
      (c) => c.trackingNumber.toLowerCase() === trackQuery.trim().toLowerCase()
    );
    setTrackedComplaint(found || null);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!formData.citizenName || !formData.citizenPhone || !formData.description) return;

    const matchedProj = projects.find(p => p.id === formData.projectId);
    const trackingNo = fileComplaint({
      ...formData,
      projectName: matchedProj ? matchedProj.projectName : "General Village Scheme",
      village: matchedProj ? matchedProj.village : "Rampur",
      district: matchedProj ? matchedProj.district : "Patna",
      state: matchedProj ? matchedProj.state : "Bihar"
    });

    setCreatedTrackingNo(trackingNo);
    setFormData({
      citizenName: "",
      citizenPhone: "",
      projectId: "",
      category: "Financial Discrepancy",
      description: "",
      image: "https://images.unsplash.com/photo-1584467541268-b040f83be3fd?auto=format&fit=crop&w=600&q=80"
    });
  };

  return (
    <div className="flex-1 flex flex-col space-y-6">
      
      {/* Page Header */}
      <div className="border-b border-govBorder pb-4">
        <h1 className="text-xl md:text-2xl font-black text-govPrimary flex items-center">
          <FileText className="w-6 h-6 text-govAccent mr-2" />
          Public Grievance Redressal Portal
        </h1>
        <p className="text-xs text-govTextSecondary">
          Bilingual platform for citizens to register construction defects, financial anomalies, or project delays.
        </p>
      </div>

      {/* DUAL SECTION LAYOUT */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* LEFT COLUMN: FILE COMPLAINT FORM */}
        <div className="lg:col-span-7 bg-white border border-govBorder rounded-lg p-5 shadow-sm space-y-5">
          
          <h2 className="text-sm font-bold text-govPrimary flex items-center pb-2 border-b border-gray-100">
            <AlertTriangle className="w-4.5 h-4.5 text-govAccent mr-1.5" />
            Grievance Registration / शिकायत पंजीकरण
          </h2>

          {createdTrackingNo ? (
            <div className="bg-emerald-50 border border-emerald-300 rounded-lg p-5 text-center space-y-4 animate-fade-in">
              <CheckCircle className="w-12 h-12 text-govSuccess mx-auto" />
              <div>
                <strong className="text-base text-govPrimary block">Grievance Registered Successfully</strong>
                <p className="text-xs text-govTextSecondary mt-1">
                  Your complaint has been written to the public audit log. A notification was sent to District Auditors.
                </p>
              </div>
              
              <div className="bg-white border border-govBorder p-3 rounded max-w-xs mx-auto">
                <span className="text-[10px] text-govTextSecondary block font-bold">COMPLAINT TRACKING NUMBER</span>
                <span className="text-sm font-mono font-black text-govPrimary">{createdTrackingNo}</span>
              </div>

              <button
                onClick={() => setCreatedTrackingNo("")}
                className="bg-govPrimary text-white text-xs font-bold px-4 py-2 rounded focus:outline-none"
              >
                File Another Complaint
              </button>
            </div>
          ) : (
            <form onSubmit={handleFormSubmit} className="space-y-4 text-xs">
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-bold text-govTextSecondary uppercase mb-1">Citizen Full Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Ramesh Kumar"
                    value={formData.citizenName}
                    onChange={(e) => setFormData({...formData, citizenName: e.target.value})}
                    className="w-full bg-govBackground border border-govBorder rounded p-2 text-xs font-semibold focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-govTextSecondary uppercase mb-1">Contact Phone (+91)</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 9876543210"
                    value={formData.citizenPhone}
                    onChange={(e) => setFormData({...formData, citizenPhone: e.target.value})}
                    className="w-full bg-govBackground border border-govBorder rounded p-2 text-xs font-semibold focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-bold text-govTextSecondary uppercase mb-1">Link to Scheme / Project ID</label>
                  <select
                    value={formData.projectId}
                    onChange={(e) => setFormData({...formData, projectId: e.target.value})}
                    className="w-full bg-govBackground border border-govBorder rounded p-2 text-xs font-semibold focus:outline-none"
                  >
                    <option value="">General Panchayat / No Specific Scheme</option>
                    {projects.map((p) => (
                      <option key={p.id} value={p.id}>[{p.id}] {p.projectName.substring(0, 40)}...</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-govTextSecondary uppercase mb-1">Grievance Category</label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({...formData, category: e.target.value})}
                    className="w-full bg-govBackground border border-govBorder rounded p-2 text-xs font-semibold focus:outline-none"
                  >
                    <option value="Financial Discrepancy">Financial Discrepancy (Fund Mismatch)</option>
                    <option value="Poor Quality Work">Poor Quality Construction Material</option>
                    <option value="Delayed Construction">Work Delay / Long Inactivity</option>
                    <option value="Corruption Red-Flags">Corruption / Bribery Flag</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-govTextSecondary uppercase mb-1">Detailed Description (Hindi or English)</label>
                <textarea
                  required
                  rows="4"
                  placeholder="Describe the issue clearly. State what materials are bad or where budget figures seem off..."
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                  className="w-full bg-govBackground border border-govBorder rounded p-2 text-xs font-semibold focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-govTextSecondary uppercase mb-1">Proof attachment photo URL (Mock upload)</label>
                <input
                  type="text"
                  placeholder="Enter online image address"
                  value={formData.image}
                  onChange={(e) => setFormData({...formData, image: e.target.value})}
                  className="w-full bg-govBackground border border-govBorder rounded p-2 text-xs font-semibold focus:outline-none"
                />
              </div>

              <div className="bg-amber-50 border border-amber-200 rounded p-3 text-[11px] text-amber-800 flex items-start space-x-2">
                <ShieldCheck className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <span>
                  <strong>Legal Agreement:</strong> Submitting false complaints constitutes an offense under the Panchayat Governance Charter. IP/ledger logs are recorded.
                </span>
              </div>

              <div className="flex justify-end pt-2">
                <button
                  type="submit"
                  className="bg-govPrimary hover:bg-govSecondary text-white font-bold px-6 py-2.5 rounded transition flex items-center space-x-2 focus:outline-none"
                >
                  <Send className="w-4 h-4 text-govAccent" />
                  <span>Submit Complaint</span>
                </button>
              </div>

            </form>
          )}

        </div>

        {/* RIGHT COLUMN: TRACK COMPLAINT AND TIMELINE STATUS */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* 1. TRACK CONSOLE */}
          <div className="bg-white border border-govBorder rounded-lg p-5 shadow-sm space-y-4">
            <h2 className="text-sm font-bold text-govPrimary flex items-center pb-2 border-b border-gray-100">
              <Search className="w-4.5 h-4.5 text-govAccent mr-1.5" />
              Track Complaint / शिकायत ट्रैकिंग
            </h2>

            <form onSubmit={handleTrackSubmit} className="flex space-x-2">
              <input
                type="text"
                required
                placeholder="e.g. GS-CMP-981242"
                value={trackQuery}
                onChange={(e) => setTrackQuery(e.target.value)}
                className="flex-1 bg-govBackground border border-govBorder rounded p-2 text-xs font-semibold focus:outline-none"
              />
              <button
                type="submit"
                className="bg-govPrimary hover:bg-govSecondary text-white text-xs font-bold px-4 py-2 rounded transition focus:outline-none"
              >
                Track Status
              </button>
            </form>

            {/* Render Track Results */}
            {searchAttempted && (
              <div className="border-t border-gray-100 pt-4 animate-fade-in text-xs space-y-3">
                {trackedComplaint ? (
                  <div className="space-y-4">
                    <div className="flex justify-between items-center bg-govBackground p-2 rounded border border-govBorder">
                      <span className="font-mono text-govTextPrimary font-bold">{trackedComplaint.trackingNumber}</span>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${
                        trackedComplaint.status === 'Resolved' ? 'bg-emerald-50 text-emerald-800 border-emerald-300' :
                        trackedComplaint.status === 'Action Scheduled' ? 'bg-blue-50 text-blue-800 border-blue-300' :
                        'bg-red-50 text-red-800 border-red-300'
                      }`}>
                        {trackedComplaint.status}
                      </span>
                    </div>

                    <div className="space-y-1">
                      <span className="text-[10px] text-govTextSecondary block font-bold">SCHEME DETAILS</span>
                      <strong className="text-govPrimary font-bold text-sm block">{trackedComplaint.projectName}</strong>
                    </div>

                    {/* Complaint Auditing timeline */}
                    <div className="space-y-3">
                      <span className="text-[10px] text-govTextSecondary block font-bold">RESOLUTION TIMELINE</span>
                      
                      <div className="relative border-l border-govBorder pl-4 space-y-4">
                        {trackedComplaint.timeline.map((item, idx) => (
                          <div key={idx} className="relative">
                            <span className="absolute -left-6 top-0.5 bg-govPrimary text-white rounded-full p-0.5 border border-white z-10">
                              <div className="w-1.5 h-1.5 bg-govAccent rounded-full"></div>
                            </span>
                            <div className="space-y-0.5">
                              <span className="text-[9px] text-govTextSecondary font-bold block">{item.date}</span>
                              <strong className="text-govTextPrimary block">{item.status}</strong>
                              <p className="text-govTextSecondary leading-relaxed text-[11px]">{item.description}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                  </div>
                ) : (
                  <div className="p-4 bg-red-50 border border-red-200 text-red-800 text-center rounded flex flex-col space-y-1">
                    <strong className="font-bold">Tracking Number Not Found</strong>
                    <span className="text-[10px]">Verify your entry digits format. (e.g. GS-CMP-981242)</span>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* 2. DEMO COMPLAINTS HELPER (Hackathon assistance) */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-5 text-xs text-blue-900 space-y-2">
            <h3 className="font-bold text-govPrimary flex items-center">
              <HelpCircle className="w-4 h-4 mr-1 text-govAccent" />
              Demo Cheat Sheet (Tracking Numbers)
            </h3>
            <p className="text-blue-900/80 leading-relaxed">
              Use these existing demo tracking numbers in the console above to immediately test status tracking flows:
            </p>
            <div className="bg-white/80 p-2.5 rounded border border-blue-100 font-mono text-[10px] space-y-1.5 text-govTextPrimary">
              <div className="flex justify-between">
                <span>Ramesh Mishra:</span>
                <strong>GS-CMP-981242</strong>
              </div>
              <div className="flex justify-between">
                <span>Sudha Devi:</span>
                <strong>GS-CMP-724185</strong>
              </div>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
