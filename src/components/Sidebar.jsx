import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Link, useLocation } from 'react-router-dom';
import { 
  Home, 
  LayoutDashboard, 
  FileSpreadsheet, 
  ShieldCheck, 
  HelpCircle, 
  FileText, 
  PieChart, 
  UserCheck, 
  Lock,
  ChevronLeft,
  ChevronRight,
  Database
} from 'lucide-react';

export default function Sidebar({ collapsed, setCollapsed }) {
  const { currentUser } = useApp();
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  // Navigation Items defined per Role
  const citizenRoutes = [
    { name: "Landing Homepage", path: "/", icon: Home },
    { name: "Citizen Dashboard", path: "/dashboard/citizen", icon: LayoutDashboard },
    { name: "Complaint Portal", path: "/complaints", icon: FileText },
    { name: "Analytics Dashboard", path: "/analytics", icon: PieChart },
  ];

  const panchayatRoutes = [
    { name: "Landing Homepage", path: "/", icon: Home },
    { name: "Panchayat Dashboard", path: "/dashboard/panchayat", icon: ShieldCheck },
    { name: "Analytics Dashboard", path: "/analytics", icon: PieChart },
  ];

  const districtRoutes = [
    { name: "Landing Homepage", path: "/", icon: Home },
    { name: "District Dashboard", path: "/dashboard/district", icon: UserCheck },
    { name: "Analytics Dashboard", path: "/analytics", icon: PieChart },
  ];

  const getRoutes = () => {
    switch (currentUser) {
      case 'panchayat': return panchayatRoutes;
      case 'district': return districtRoutes;
      case 'citizen':
      default:
        return citizenRoutes;
    }
  };

  const currentRoutes = getRoutes();

  return (
    <aside 
      className={`bg-white border-r border-govBorder flex flex-col transition-all duration-300 relative z-30 shrink-0 ${
        collapsed ? 'w-16' : 'w-64'
      }`}
    >
      {/* Collapse Toggle Button */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="absolute -right-3 top-4 bg-govPrimary hover:bg-govSecondary text-white border border-govBorder rounded-full p-1 cursor-pointer transition shadow-md z-40 focus:outline-none"
        aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
      >
        {collapsed ? <ChevronRight className="w-3.5 h-3.5" /> : <ChevronLeft className="w-3.5 h-3.5" />}
      </button>

      {/* Sidebar Header Brand (Only visible if expanded) */}
      {!collapsed ? (
        <div className="p-4 border-b border-gray-100 bg-[#F8FAFC]">
          <div className="flex items-center space-x-2 text-govPrimary font-bold text-xs uppercase tracking-widest mb-1">
            <Database className="w-4 h-4 text-govAccent" />
            <span>Panchayat Ledger</span>
          </div>
          <span className="text-[10px] text-govTextSecondary block font-medium">
            Active Node ID: <code className="bg-gray-200 px-1 py-0.5 rounded text-[9px] font-mono">gs-node-032</code>
          </span>
        </div>
      ) : (
        <div className="p-4 border-b border-gray-100 flex justify-center bg-[#F8FAFC]">
          <Database className="w-5 h-5 text-govAccent" />
        </div>
      )}

      {/* Navigation List */}
      <nav className="flex-1 py-4 space-y-1.5 px-3">
        {currentRoutes.map((route, index) => {
          const Icon = route.icon;
          const active = isActive(route.path);
          return (
            <Link
              key={index}
              to={route.path}
              className={`flex items-center space-x-3 px-3 py-2.5 rounded-md text-xs font-semibold transition ${
                active 
                  ? 'bg-govPrimary text-white shadow-sm' 
                  : 'text-govTextPrimary hover:bg-gray-50 hover:text-govPrimary'
              }`}
            >
              <Icon className={`w-4 h-4 shrink-0 ${active ? 'text-govAccent' : 'text-govSecondary'}`} />
              {!collapsed && <span>{route.name}</span>}
            </Link>
          );
        })}
      </nav>

      {/* Sidebar Footer node parameters */}
      <div className="p-3 border-t border-gray-100 text-[10px] text-govTextSecondary">
        {!collapsed ? (
          <div className="bg-gray-50 rounded-md p-2 border border-gray-200">
            <div className="flex justify-between items-center mb-1">
              <span>Status:</span>
              <span className="text-govSuccess font-bold flex items-center">
                <span className="w-1.5 h-1.5 rounded-full bg-govSuccess inline-block mr-1 animate-pulse"></span>
                Synced
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span>Block:</span>
              <span className="font-mono text-gray-700">#108,510</span>
            </div>
          </div>
        ) : (
          <div className="flex justify-center">
            <span className="w-2 h-2 rounded-full bg-govSuccess inline-block animate-pulse"></span>
          </div>
        )}
      </div>
    </aside>
  );
}
