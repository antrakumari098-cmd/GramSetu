import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { 
  BarChart, 
  IndianRupee, 
  Blocks, 
  ShieldCheck, 
  TrendingUp, 
  AlertTriangle,
  FolderOpen,
  RefreshCw,
  Globe,
  Database
} from 'lucide-react';

export default function Analytics() {
  const { projects, complaints } = useApp();

  // Live Blockchain ticker state
  const [liveTxns, setLiveTxns] = useState([
    { block: 108510, type: "Contract Commit", detail: "Swachh Bharat: Completed", hash: "0x2e8b28f...3281", time: "Just now" },
    { block: 108509, type: "Disbursal Release", detail: "Jal Jeevan Tank: ₹9.5L", hash: "0x8f2a4c6...d08e", time: "1 min ago" },
    { block: 108508, type: "Contract Commit", detail: "PMGSY road: Audited", hash: "0xf3e82b7...55cc", time: "4 mins ago" }
  ]);

  // Simulate a live consensus ledger feed
  useEffect(() => {
    const interval = setInterval(() => {
      const randomBlock = 108511 + Math.floor(Math.random() * 100);
      const types = ["Contract Commit", "Disbursal Release", "Grievance Logged", "Audit Sealed"];
      const selectedType = types[Math.floor(Math.random() * types.length)];
      
      let detail = "Panchayat Solar: Completed";
      if (selectedType === "Disbursal Release") detail = `Rural Road: ₹${Math.floor(2 + Math.random() * 8)}L`;
      else if (selectedType === "Grievance Logged") detail = "Grievance GS-CMP filed";
      else if (selectedType === "Audit Sealed") detail = "Social Audit clearance certified";

      const newHash = '0x' + Array.from({length: 8}, () => Math.floor(Math.random()*16).toString(16)).join('') + '...' + Array.from({length: 4}, () => Math.floor(Math.random()*16).toString(16)).join('');

      setLiveTxns((prev) => [
        {
          block: randomBlock,
          type: selectedType,
          detail: detail,
          hash: newHash,
          time: "Just now"
        },
        ...prev.slice(0, 4) // Limit ticker length
      ]);
    }, 4500);

    return () => clearInterval(interval);
  }, []);

  // Compute metrics
  const totalProjects = projects.length;
  const completedProjects = projects.filter(p => p.status === 'Completed' || p.status === 'Audited').length;
  const totalBudget = projects.reduce((sum, p) => sum + p.budget, 0);
  const totalReleased = projects.reduce((sum, p) => sum + p.fundReleased, 0);
  const totalUsed = projects.reduce((sum, p) => sum + p.fundUsed, 0);
  const totalComplaints = complaints.length;
  const resolvedComplaints = complaints.filter(c => c.status === 'Resolved').length;

  // Process data for charts
  // 1. Department Allocation data
  const deptData = projects.reduce((acc, p) => {
    acc[p.department] = (acc[p.department] || 0) + p.budget;
    return acc;
  }, {});

  const sortedDeptData = Object.entries(deptData).sort((a, b) => b[1] - a[1]);
  const maxDeptBudget = Math.max(...Object.values(deptData), 1);

  // 2. Village Distribution count
  const villageData = projects.reduce((acc, p) => {
    acc[p.village] = (acc[p.village] || 0) + 1;
    return acc;
  }, {});
  const sortedVillageData = Object.entries(villageData).sort((a, b) => b[1] - a[1]);
  const maxVillageProjects = Math.max(...Object.values(villageData), 1);

  return (
    <div className="flex-1 flex flex-col space-y-6">
      
      {/* Header */}
      <div className="border-b border-govBorder pb-4">
        <h1 className="text-xl md:text-2xl font-black text-govPrimary flex items-center">
          <BarChart className="w-6 h-6 text-govAccent mr-2" />
          Platform Analytics & Live Ledger
        </h1>
        <p className="text-xs text-govTextSecondary">
          Consolidated statistical reports of fund distributions, execution rates, and direct ledger validator operations.
        </p>
      </div>

      {/* METRICS ROW */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        
        {/* Metric 1 */}
        <div className="bg-white border border-govBorder rounded-lg p-5 shadow-sm">
          <div className="flex justify-between items-start mb-2">
            <span className="text-[10px] font-bold text-govTextSecondary uppercase">Total Registered</span>
            <FolderOpen className="w-4 h-4 text-govPrimary" />
          </div>
          <strong className="text-2xl font-black text-govPrimary block">{totalProjects} Schemes</strong>
          <span className="text-[10px] text-govTextSecondary block mt-1">
            <strong>{completedProjects}</strong> fully constructed
          </span>
        </div>

        {/* Metric 2 */}
        <div className="bg-white border border-govBorder rounded-lg p-5 shadow-sm">
          <div className="flex justify-between items-start mb-2">
            <span className="text-[10px] font-bold text-govTextSecondary uppercase">Sanctioned Budget</span>
            <IndianRupee className="w-4 h-4 text-govPrimary" />
          </div>
          <strong className="text-2xl font-black text-govPrimary block">₹{(totalBudget/100000).toFixed(1)}L</strong>
          <span className="text-[10px] text-govTextSecondary block mt-1">
            Released: <strong>₹{(totalReleased/100000).toFixed(1)}L</strong>
          </span>
        </div>

        {/* Metric 3 */}
        <div className="bg-white border border-govBorder rounded-lg p-5 shadow-sm">
          <div className="flex justify-between items-start mb-2">
            <span className="text-[10px] font-bold text-govTextSecondary uppercase">Fund Utilization</span>
            <TrendingUp className="w-4 h-4 text-govSuccess" />
          </div>
          <strong className="text-2xl font-black text-govSuccess block">₹{(totalUsed/100000).toFixed(1)}L</strong>
          <span className="text-[10px] text-govTextSecondary block mt-1 font-semibold">
            {totalReleased > 0 ? Math.round((totalUsed/totalReleased)*100) : 0}% efficiency rate
          </span>
        </div>

        {/* Metric 4 */}
        <div className="bg-white border border-govBorder rounded-lg p-5 shadow-sm">
          <div className="flex justify-between items-start mb-2">
            <span className="text-[10px] font-bold text-govTextSecondary uppercase">Audit & Redressal</span>
            <AlertTriangle className="w-4 h-4 text-govWarning" />
          </div>
          <strong className="text-2xl font-black text-govPrimary block">{totalComplaints} Grievances</strong>
          <span className="text-[10px] text-govTextSecondary block mt-1">
            Resolved: <strong className="text-govSuccess">{resolvedComplaints}</strong> ({totalComplaints > 0 ? Math.round((resolvedComplaints/totalComplaints)*100) : 100}%)
          </span>
        </div>

      </div>

      {/* DUAL DATA CHARTS (SVG BASED) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Chart 1: Department budget allocation */}
        <div className="bg-white border border-govBorder rounded-lg p-5 shadow-sm space-y-4">
          <h2 className="text-sm font-bold text-govPrimary flex items-center pb-2 border-b border-gray-100">
            <IndianRupee className="w-4 h-4 text-govAccent mr-1.5" />
            Budget Distribution by Sector Department
          </h2>

          <div className="space-y-4">
            {sortedDeptData.map(([dept, budget], i) => {
              const widthPct = (budget / maxDeptBudget) * 100;
              return (
                <div key={i} className="space-y-1.5 text-xs">
                  <div className="flex justify-between font-semibold text-govTextPrimary">
                    <span className="truncate max-w-[70%]" title={dept}>{dept}</span>
                    <span>₹{(budget/100000).toFixed(1)}L</span>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-3 border border-gray-200">
                    <div 
                      className="bg-govPrimary h-3.5 rounded-full transition-all duration-500" 
                      style={{ width: `${widthPct}%` }}
                    ></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Chart 2: Village project counts */}
        <div className="bg-white border border-govBorder rounded-lg p-5 shadow-sm space-y-4">
          <h2 className="text-sm font-bold text-govPrimary flex items-center pb-2 border-b border-gray-100">
            <FolderOpen className="w-4 h-4 text-govAccent mr-1.5" />
            Active Projects Distribution per Village
          </h2>

          <div className="space-y-4">
            {sortedVillageData.map(([village, count], i) => {
              const widthPct = (count / maxVillageProjects) * 100;
              return (
                <div key={i} className="space-y-1.5 text-xs">
                  <div className="flex justify-between font-semibold text-govTextPrimary">
                    <span>{village} Panchayat</span>
                    <span>{count} Schemes</span>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-3 border border-gray-200">
                    <div 
                      className="bg-govSecondary h-3.5 rounded-full transition-all duration-500" 
                      style={{ width: `${widthPct}%` }}
                    ></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>

      {/* BLOCKCHAIN LEDGER TICKER */}
      <div className="bg-[#1F2937] text-white rounded-lg p-5 shadow-lg border border-gray-800 space-y-4">
        
        <div className="flex justify-between items-center pb-2 border-b border-gray-800">
          <h2 className="text-sm font-bold text-white flex items-center">
            <Blocks className="w-5 h-5 text-govAccent mr-2 animate-pulse" />
            Consensus Node Broadcast logs (Active Feed)
          </h2>
          <span className="text-[10px] text-govAccent font-bold flex items-center">
            <span className="w-1.5 h-1.5 rounded-full bg-govSuccess inline-block mr-1.5 animate-ping"></span>
            Live Node syncing
          </span>
        </div>

        {/* Live list */}
        <div className="space-y-3 font-mono text-[11px]">
          {liveTxns.map((tx, idx) => (
            <div 
              key={idx} 
              className="flex flex-col md:flex-row justify-between p-3 bg-gray-900/60 rounded border border-gray-800 gap-2 items-start md:items-center animate-slide-in"
            >
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-govAccent font-bold bg-govPrimary/40 px-2 py-0.5 rounded text-[10px]">
                  BLOCK #{tx.block}
                </span>
                
                <span className="text-gray-300 font-bold uppercase text-[9px] border border-gray-700 px-1.5 rounded">
                  {tx.type}
                </span>

                <span className="text-white font-semibold font-sans">{tx.detail}</span>
              </div>

              <div className="flex items-center space-x-3 text-right">
                <span className="text-emerald-500 font-bold">{tx.hash}</span>
                <span className="text-[9px] text-gray-500">{tx.time}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
