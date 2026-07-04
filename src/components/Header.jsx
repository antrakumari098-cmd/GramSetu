import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Bell, User, Globe, Moon, Sun, ShieldAlert, Award, FileText, ChevronDown, LogOut } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

export default function Header() {
  const { currentUser, changeRole, notifications, markNotificationsRead, toasts } = useApp();
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const navigate = useNavigate();

  const unreadNotifications = notifications.filter(n => !n.read && (n.role === currentUser || n.role === 'citizen'));

  const handleRoleSelect = (role) => {
    changeRole(role);
    setShowProfile(false);
    navigate(`/dashboard/${role}`);
  };

  return (
    <header className="w-full bg-white shadow-sm border-b border-govBorder sticky top-0 z-40">
      {/* 1. Indian Flag Tricolor Ribbon */}
      <div className="w-full h-1 flex">
        <div className="flex-1 bg-[#F4A300]"></div> {/* Saffron */}
        <div className="flex-1 bg-white"></div>       {/* White */}
        <div className="flex-1 bg-[#2E7D32]"></div>   {/* Green */}
      </div>

      {/* 2. Top Utility Bar (NIC-style) */}
      <div className="bg-[#1F2937] text-white text-xs px-4 py-1.5 flex justify-between items-center font-medium">
        <div className="flex items-center space-x-4">
          <span className="hover:underline cursor-pointer">भारत सरकार | Government of India</span>
          <span className="hidden md:inline hover:underline cursor-pointer">पंचायती राज मंत्रालय | Ministry of Panchayati Raj</span>
        </div>
        <div className="flex items-center space-x-4">
          <span className="hover:underline cursor-pointer">Skip to Main Content</span>
          <span className="hidden md:inline hover:underline cursor-pointer">Screen Reader Access</span>
          <div className="flex items-center space-x-1.5 border-l border-gray-600 pl-3">
            <span className="px-1 hover:text-govAccent cursor-pointer font-bold">A-</span>
            <span className="px-1 hover:text-govAccent cursor-pointer font-bold">A</span>
            <span className="px-1 hover:text-govAccent cursor-pointer font-bold">A+</span>
          </div>
          <div className="flex items-center space-x-1 border-l border-gray-600 pl-3 cursor-pointer hover:text-govAccent">
            <Globe className="w-3.5 h-3.5" />
            <span>English / हिंदी</span>
          </div>
        </div>
      </div>

      {/* 3. Main Government Banner */}
      <div className="px-4 py-3 md:px-8 flex justify-between items-center max-w-7xl mx-auto">
        <Link to="/" className="flex items-center space-x-3 group">
          {/* Stylized Indian Government-style Crest / Blockchain Badge */}
          <div className="w-12 h-12 bg-govPrimary rounded-md flex flex-col justify-center items-center text-white font-bold text-xs relative overflow-hidden border border-govAccent">
            <div className="absolute top-0 left-0 right-0 h-1 bg-[#F4A300]"></div>
            <span className="text-[10px] tracking-widest text-[#F4A300] font-serif leading-none mt-1">GOV</span>
            <span className="text-base font-serif leading-tight">GS</span>
            <div className="absolute bottom-0 left-0 right-0 h-1 bg-[#2E7D32]"></div>
          </div>
          
          <div className="flex flex-col">
            <div className="flex items-center space-x-1">
              <span className="text-xl md:text-2xl font-bold text-govPrimary tracking-tight">GramSetu</span>
              <span className="text-xs bg-[#E5EDF6] text-govPrimary px-2 py-0.5 rounded border border-govSecondary/20 font-semibold font-mono">Web3</span>
            </div>
            <span className="text-[10px] md:text-xs text-govSecondary font-medium tracking-wide">
              राष्ट्रीय पंचायत ब्लॉकचेन बही-खाता | National Panchayat Blockchain Ledger
            </span>
          </div>
        </Link>

        {/* 4. Controls & Profiles */}
        <div className="flex items-center space-x-4">
          
          {/* Quick Role Indicators */}
          <div className="hidden lg:flex items-center space-x-2 mr-2">
            <span className="text-xs text-govTextSecondary font-medium">Dashboard Mode:</span>
            <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${
              currentUser === 'district' ? 'bg-red-50 text-red-700 border-red-200' :
              currentUser === 'panchayat' ? 'bg-amber-50 text-amber-700 border-amber-200' :
              'bg-emerald-50 text-emerald-700 border-emerald-200'
            }`}>
              {currentUser === 'district' ? 'District Officer' :
               currentUser === 'panchayat' ? 'Panchayat Officer' :
               'Citizen Access'}
            </span>
          </div>

          {/* Notifications Trigger */}
          <div className="relative">
            <button 
              onClick={() => {
                setShowNotifications(!showNotifications);
                setShowProfile(false);
              }}
              className="p-2 hover:bg-gray-100 rounded-full transition relative border border-gray-200 focus:outline-none focus:ring-2 focus:ring-govPrimary"
              aria-label="View notifications"
            >
              <Bell className="w-5 h-5 text-govPrimary" />
              {unreadNotifications.length > 0 && (
                <span className="absolute top-0.5 right-0.5 bg-govDanger text-white font-bold text-[10px] w-4.5 h-4.5 rounded-full flex items-center justify-center animate-bounce">
                  {unreadNotifications.length}
                </span>
              )}
            </button>

            {/* Notifications Dropdown */}
            {showNotifications && (
              <div className="absolute right-0 mt-2.5 w-80 bg-white rounded-lg shadow-xl border border-govBorder overflow-hidden z-50 animate-fade-in">
                <div className="bg-govPrimary text-white px-4 py-2.5 flex justify-between items-center">
                  <span className="font-semibold text-sm">Notifications ({unreadNotifications.length})</span>
                  <button 
                    onClick={markNotificationsRead}
                    className="text-[11px] underline hover:text-govAccent cursor-pointer focus:outline-none"
                  >
                    Mark all read
                  </button>
                </div>
                <div className="max-h-64 overflow-y-auto divide-y divide-gray-100">
                  {unreadNotifications.length === 0 ? (
                    <div className="p-4 text-center text-xs text-govTextSecondary">
                      No new notifications.
                    </div>
                  ) : (
                    unreadNotifications.map((n) => (
                      <div key={n.id} className="p-3 hover:bg-gray-50 transition text-xs">
                        <div className="flex justify-between items-start mb-1">
                          <span className={`font-semibold ${
                            n.type === 'danger' ? 'text-govDanger' :
                            n.type === 'warning' ? 'text-govWarning' :
                            'text-govPrimary'
                          }`}>{n.title}</span>
                          <span className="text-[10px] text-govTextSecondary">{n.date.split(' ')[1]} {n.date.split(' ')[2]}</span>
                        </div>
                        <p className="text-govTextSecondary mb-1.5 leading-relaxed">{n.message}</p>
                        <span className="text-[10px] uppercase font-bold tracking-wider text-govSecondary px-1.5 py-0.5 bg-gray-100 rounded">
                          {n.role}
                        </span>
                      </div>
                    ))
                  )}
                </div>
                <div className="bg-gray-50 px-4 py-2 text-center border-t border-gray-100">
                  <Link 
                    to={`/dashboard/${currentUser}`} 
                    onClick={() => setShowNotifications(false)}
                    className="text-[11px] font-semibold text-govPrimary hover:underline"
                  >
                    View Dashboard Activity
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* User Profile & Demo Persona Switcher */}
          <div className="relative">
            <button
              onClick={() => {
                setShowProfile(!showProfile);
                setShowNotifications(false);
              }}
              className="flex items-center space-x-1.5 p-1 px-2.5 rounded-full hover:bg-gray-100 transition border border-gray-200 focus:outline-none focus:ring-2 focus:ring-govPrimary"
            >
              <div className="w-7 h-7 bg-govPrimary text-white rounded-full flex items-center justify-center text-xs font-bold">
                {currentUser === 'district' ? 'DO' : currentUser === 'panchayat' ? 'PO' : 'CZ'}
              </div>
              <ChevronDown className="w-3.5 h-3.5 text-govTextSecondary" />
            </button>

            {/* Profile Dropdown & Persona Switcher */}
            {showProfile && (
              <div className="absolute right-0 mt-2.5 w-64 bg-white rounded-lg shadow-xl border border-govBorder overflow-hidden z-50">
                <div className="p-4 border-b border-gray-100 bg-gray-50">
                  <span className="text-xs text-govTextSecondary block">Demonstration Profile</span>
                  <span className="font-bold text-govPrimary capitalize">{currentUser} Portal</span>
                </div>
                
                <div className="p-2 border-b border-gray-100">
                  <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider px-3 py-1.5 block">
                    Switch Persona (Demo)
                  </span>
                  
                  <button 
                    onClick={() => handleRoleSelect('citizen')}
                    className={`w-full text-left px-3 py-2 text-xs rounded-md transition flex items-center justify-between ${
                      currentUser === 'citizen' ? 'bg-emerald-50 text-emerald-800 font-semibold' : 'hover:bg-gray-50 text-govTextPrimary'
                    }`}
                  >
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                      <span>Citizen (Public)</span>
                    </div>
                    {currentUser === 'citizen' && <span className="text-[10px] text-emerald-600 font-bold">Active</span>}
                  </button>

                  <button 
                    onClick={() => handleRoleSelect('panchayat')}
                    className={`w-full text-left px-3 py-2 text-xs rounded-md transition flex items-center justify-between ${
                      currentUser === 'panchayat' ? 'bg-amber-50 text-amber-800 font-semibold' : 'hover:bg-gray-50 text-govTextPrimary'
                    }`}
                  >
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 rounded-full bg-amber-500"></div>
                      <span>Panchayat Officer</span>
                    </div>
                    {currentUser === 'panchayat' && <span className="text-[10px] text-amber-600 font-bold">Active</span>}
                  </button>

                  <button 
                    onClick={() => handleRoleSelect('district')}
                    className={`w-full text-left px-3 py-2 text-xs rounded-md transition flex items-center justify-between ${
                      currentUser === 'district' ? 'bg-red-50 text-red-800 font-semibold' : 'hover:bg-gray-50 text-govTextPrimary'
                    }`}
                  >
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 rounded-full bg-red-500"></div>
                      <span>District Officer</span>
                    </div>
                    {currentUser === 'district' && <span className="text-[10px] text-red-600 font-bold">Active</span>}
                  </button>
                </div>

                <div className="p-1">
                  <button 
                    onClick={() => {
                      setShowProfile(false);
                      navigate('/auth');
                    }}
                    className="w-full text-left px-3 py-2 text-xs rounded-md text-govDanger hover:bg-red-50 transition flex items-center space-x-2"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Log Out from Session</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 5. Announcements Notice Ticker (Government Style) */}
      <div className="bg-[#E5EDF6] border-t border-b border-[#C2D3E8] py-1 px-4 overflow-hidden flex items-center">
        <span className="bg-govPrimary text-white font-bold text-[10px] md:text-xs px-2.5 py-0.5 rounded tracking-wide shrink-0 mr-3 flex items-center shadow-sm">
          <Award className="w-3 h-3 text-govAccent mr-1" />
          नवीन सूचना / NEW NOTICE
        </span>
        <div className="relative overflow-hidden w-full h-5 text-xs text-govPrimary font-medium">
          <div className="animate-marquee absolute flex space-x-8">
            <span>🔴 Social audit for fiscal year 2025-26 is now active across all Panchayats of Patna District. Citizens are urged to review funds utilization ledger.</span>
            <span>🔷 Real-time project geo-tagging uploaded on IPFS nodes successfully synced with Block #108510.</span>
            <span>🔴 Citizens can file online complaints for any budget discrepancies via the GramSetu Complaint Redressal Portal.</span>
          </div>
        </div>
      </div>
    </header>
  );
}
